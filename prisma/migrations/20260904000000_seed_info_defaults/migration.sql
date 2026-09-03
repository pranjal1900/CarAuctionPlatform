-- The application expects a singleton settings record with id "1".
-- Keep existing production settings unchanged when this record already exists.
INSERT INTO "Info" (
    "id",
    "isAuctionOpened",
    "auctionFee",
    "equipment",
    "color",
    "gearType",
    "fuel",
    "city",
    "genCondition",
    "adminEmails",
    "createdAt",
    "updatedAt"
)
VALUES (
    '1',
    true,
    5000,
    ARRAY[]::TEXT[],
    ARRAY[]::TEXT[],
    ARRAY[]::TEXT[],
    ARRAY[]::TEXT[],
    ARRAY[]::TEXT[],
    '',
    ARRAY[]::TEXT[],
    CURRENT_TIMESTAMP,
    CURRENT_TIMESTAMP
)
ON CONFLICT ("id") DO NOTHING;
