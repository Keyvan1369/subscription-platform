CREATE UNIQUE INDEX "Subscription_one_current_per_user"
ON "Subscription" ("userId")
WHERE "status" IN ('PENDING', 'ACTIVE', 'PAST_DUE');