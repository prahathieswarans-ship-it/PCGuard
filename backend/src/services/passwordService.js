
import argon2 from "argon2";

// Argon2id configuration
const HASH_OPTIONS = {
    type: argon2.argon2id,
    memoryCost: 19456,
    timeCost: 2,
    parallelism: 1
};

// Hash a password
export const hashPassword = async (password) => {
    return await argon2.hash(password, HASH_OPTIONS);
};

// Verify a password
export const verifyPassword = async (hashedPassword, password) => {
    return await argon2.verify(hashedPassword, password);
};
