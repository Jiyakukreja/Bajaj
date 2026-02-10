require("dotenv").config();

const express = require("express");
const { getSingleWordAnswer } = require("./aiService");

const app = express();
const port = process.env.PORT || 3000;
const officialEmail = "jiya1860.be23@chitkara.edu.in" || "YOUR_CHITKARA_EMAIL";

app.use(express.json());

function sendError(res, statusCode, message) {
  return res.status(statusCode).json({
    is_success: false,
    official_email: officialEmail,
    error: message,
  });
}

function isInteger(value) {
  return Number.isInteger(value);
}

function isPrime(n) {
  if (!isInteger(n) || n <= 1) return false;
  if (n === 2) return true;
  if (n % 2 === 0) return false;
  const limit = Math.floor(Math.sqrt(n));
  for (let i = 3; i <= limit; i += 2) {
    if (n % i === 0) return false;
  }
  return true;
}

function fibonacciSeries(length) {
  if (!isInteger(length) || length < 0) {
    throw new Error("fibonacci must be a non-negative integer");
  }
  const series = [];
  for (let i = 0; i < length; i++) {
    if (i === 0) series.push(0);
    else if (i === 1) series.push(1);
    else series.push(series[i - 1] + series[i - 2]);
  }
  return series;
}

function gcd(a, b) {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b !== 0) {
    const t = b;
    b = a % b;
    a = t;
  }
  return a;
}

function lcmOfArray(numbers) {
  if (!Array.isArray(numbers) || numbers.length === 0) {
    throw new Error("lcm must be a non-empty array of integers");
  }
  let currentLcm = Math.abs(numbers[0]);
  for (let i = 1; i < numbers.length; i++) {
    const n = Math.abs(numbers[i]);
    if (!isInteger(n)) {
      throw new Error("lcm array must contain only integers");
    }
    if (currentLcm === 0 || n === 0) {
      currentLcm = 0;
    } else {
      currentLcm = (currentLcm * n) / gcd(currentLcm, n);
    }
  }
  return currentLcm;
}

function hcfOfArray(numbers) {
  if (!Array.isArray(numbers) || numbers.length === 0) {
    throw new Error("hcf must be a non-empty array of integers");
  }
  let currentGcd = Math.abs(numbers[0]);
  if (!isInteger(currentGcd)) {
    throw new Error("hcf array must contain only integers");
  }
  for (let i = 1; i < numbers.length; i++) {
    const n = Math.abs(numbers[i]);
    if (!isInteger(n)) {
      throw new Error("hcf array must contain only integers");
    }
    currentGcd = gcd(currentGcd, n);
  }
  return currentGcd;
}

app.get("/health", (req, res) => {
  return res.json({
    is_success: true,
    official_email: officialEmail,
  });
});

app.post("/bfhl", async (req, res) => {
  try {
    const body = req.body || {};
    const keys = Object.keys(body);

    if (keys.length !== 1) {
      return sendError(res, 400, "Request body must contain exactly one key");
    }

    const key = keys[0];

    switch (key) {
      case "fibonacci": {
        const value = body.fibonacci;
        if (!isInteger(value) || value < 0) {
          return sendError(res, 400, "fibonacci must be a non-negative integer");
        }
        const data = fibonacciSeries(value);
        return res.json({ is_success: true, official_email: officialEmail, data });
      }

      case "prime": {
        const arr = body.prime;
        if (!Array.isArray(arr)) {
          return sendError(res, 400, "prime must be an array of integers");
        }
        const primes = arr.filter((n) => isPrime(n));
        return res.json({ is_success: true, official_email: officialEmail, data: primes });
      }

      case "lcm": {
        const arr = body.lcm;
        if (!Array.isArray(arr) || arr.length === 0) {
          return sendError(res, 400, "lcm must be a non-empty array of integers");
        }
        const data = lcmOfArray(arr);
        return res.json({ is_success: true, official_email: officialEmail, data });
      }

      case "hcf": {
        const arr = body.hcf;
        if (!Array.isArray(arr) || arr.length === 0) {
          return sendError(res, 400, "hcf must be a non-empty array of integers");
        }
        const data = hcfOfArray(arr);
        return res.json({ is_success: true, official_email: officialEmail, data });
      }

      case "AI": {
        const question = body.AI;
        if (typeof question !== "string" || !question.trim()) {
          return sendError(res, 400, "AI must be a non-empty string question");
        }

        try {
          const answer = await getSingleWordAnswer(question);
          return res.json({ is_success: true, official_email: officialEmail, data: answer });
        } catch (err) {
          console.error("AI error:", err.message || err);
          return sendError(res, 502, "Failed to get response from AI service");
        }
      }

      default:
        return sendError(res, 400, `Unsupported key: ${key}`);
    }
  } catch (err) {
    console.error("Unexpected error:", err);
    return sendError(res, 500, "Internal server error");
  }
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
