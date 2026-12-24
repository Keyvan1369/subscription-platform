import { prisma } from "../../config/database.js";
import { Prisma } from "../../generated/prisma/client.js";

import { AppError } from "../../utils/app-error.js";
import { calculatePeriodEnd } from "../../utils/billing-period.js";

import type {
  CreateSubscriptionInput,
} from "./subscription.validation.js";

export async function createSubscription(
  userId: string,
  data: CreateSubscriptionInput
) {
  try {
    return await prisma.$transaction(async (tx) => {

      // 1. Find the selected plan
      const plan = await tx.plan.findUnique({
        where: {
          id: data.planId,
        },
      });

      if (!plan || !plan.isActive) {
        throw new AppError(404, "Plan not found");
      }

      // 2. Check existing subscription
      const existingSubscription =
        await tx.subscription.findFirst({
          where: {
            userId,
            status: {
              in: ["ACTIVE", "PENDING", "PAST_DUE"],
            },
          },
        });

      if (existingSubscription) {
        throw new AppError(
          409,
          "User already has a current subscription"
        );
      }

      // 3. Check whether the plan is free
      const isFree = plan.price.isZero();

      const now = new Date();

      // 4. Create subscription
      return tx.subscription.create({
        data: {
          userId,
          planId: plan.id,

          // Price snapshot
          price: plan.price,
          currency: plan.currency,

          status: isFree ? "ACTIVE" : "PENDING",

          currentPeriodStart: isFree ? now : null,

          currentPeriodEnd: isFree
            ? calculatePeriodEnd(now, plan.interval)
            : null,
        },

        include: {
          plan: true,
        },
      });
    });
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    ) {
      throw new AppError(
        409,
        "User already has a current subscription"
      );
    }

    throw error;
  }
}
// Get subscriptions belonging to a specific user
export async function getUserSubscriptions(userId: string) {
  return prisma.subscription.findMany({
    where: {
      userId,
    },
    include: {
      plan: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  });
}

// Get all subscriptions for administrators
export async function getAllSubscriptions() {
  return prisma.subscription.findMany({
    include: {
      plan: true,
      user: {
        select: {
          id: true,
          email: true,
          firstName: true,
          lastName: true,
        },
      },
    },
    orderBy: {
      createdAt: "desc",
    },
  });
}