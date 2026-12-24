import { prisma } from "../../config/database.js";
import type { CreatePlanInput , UpdatePlanInput} from "./plan.validation.js";



// Create a new plan
export async function createPlan(data: CreatePlanInput) {
  return prisma.plan.create({
    data: {
      name: data.name,
      description: data.description,
      price: data.price,
      currency: data.currency ?? "EUR",
      interval: data.interval,
    },
  });
}

// Get all active plans
export async function getActivePlans() {
  return prisma.plan.findMany({
    where: {
      isActive: true,
    },
    orderBy: {
      price: "asc",
    },
  });
}

// Get all plans for administrators
export async function getAllPlans() {
  return prisma.plan.findMany({
    orderBy: {
      createdAt: "desc",
    },
  });
}

// Find a plan by ID
export async function getPlanById(id: string) {
  return prisma.plan.findUnique({
    where: { id },
  });
}

// Deactivate a plan
export async function deactivatePlan(id: string) {
  return prisma.plan.update({
    where: { id },
    data: {
      isActive: false,
    },
  });
}
// Update an existing plan
export async function updatePlan(
  id: string,
  data: UpdatePlanInput
) {
  return prisma.plan.update({
    where: { id },
    data,
  });
}