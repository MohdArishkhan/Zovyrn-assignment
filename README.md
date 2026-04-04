<div align="center">
  <br />
    <img src="https://i.postimg.cc/tJsYLQcP/test1.jpg" alt="Project Banner">
  
  <br />

  <div>
    <img src="https://img.shields.io/badge/-TypeScript-black?style=for-the-badge&logoColor=white&logo=typescript&color=3178C6" alt="typescript" />
    <img src="https://img.shields.io/badge/-Next_JS-black?style=for-the-badge&logoColor=white&logo=nextdotjs&color=000000" alt="nextdotjs" />
    <img src="https://img.shields.io/badge/-Tailwind_CSS-black?style=for-the-badge&logoColor=white&logo=tailwindcss&color=06B6D4" alt="tailwindcss" />
  </div>

  <h3 align="center">Finan Smart</h3>

  <h1 align="center">
    <a href="https://zovyrn-assignment.vercel.app/" target="_blank">https://zovyrn-assignment.vercel.app/</a>
  </h1>

   <div align="center">
     Created and maintained by <b>Mohd Arish Khan</b>
    </div>
</div>

## 📋 <a name="table">Table of Contents</a>

1. 🤖 [Introduction](#introduction)
2. ⚙️ [Tech Stack](#tech-stack)
3. 🔋 [Features](#features)
4. 🤸 [Quick Start](#quick-start)
5. 🕸️ [Assets & Code](#snippets)
6. 🚀 [More](#more)


## <a name="introduction">🤖 Introduction</a>

Built with the latest Next.js and TypeScript, Finan Smart is an advanced AI financial advice tool. It allows users to input their income, expenses, and budgets, and receive personalized financial advice based on their financial data. This project is perfect for those looking to learn how to integrate AI-driven insights and financial management into a Next.js application.


## <a name="tech-stack">⚙️ Tech Stack</a>

- Next.js
- TypeScript
- OpenAI API
- Tailwind CSS

## <a name="features">🔋 Features</a>

👉 **Income and Expense Input**: Allows users to input their income and expenses.

👉 **Budget Management**: Enables users to manage their budgets effectively.

👉 **Personalized Financial Advice**: Provides detailed financial advice based on user-specific financial data using OpenAI's GPT-4 model.

👉 **Responsive Design**: Ensures a seamless experience across different devices.

## <a name="quick-start">🤸 Quick Start</a>

Follow these steps to set up the project locally on your machine.

**Prerequisites**

Make sure you have the following installed on your machine:

- [Git](https://git-scm.com/)
- [Node.js](https://nodejs.org/en)
- [npm](https://www.npmjs.com/) (Node Package Manager)

**Cloning the Repository**

```bash
git clone https://github.com/mohdarishkhan/ai-finance-tracking.git
cd ai-finance-tracking
```

**Installation**

Install the project dependencies using npm:

```bash
npm install
```

**Set Up Environment Variables**

Create a new file named `.env.local` in the root of your project and add the following content:

```env
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=p
CLERK_SECRET_KEY=

NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/
OPENAI_API_KEY=

NEXT_PUBLIC_DATABASE_URL=

```

Replace the placeholder values with your actual credentials. You can obtain OpenAI credentials by signing up on the [OpenAI website](https://openai.com/).

## API Documentation

### POST /api/financial-advice

Generates short, personalized financial advice based on budget, income, and expense totals.

Request body:

```json
{
  "totalBudget": 1200,
  "totalIncome": 3000,
  "totalSpend": 850
}
```

Success response (`200`):

```json
{
  "advice": "Your expenses are controlled relative to your income. Keep a fixed savings percentage and review discretionary spending weekly to improve consistency."
}
```

Validation error (`400`):

```json
{
  "error": "Invalid payload. totalBudget, totalIncome, totalSpend must be numbers."
}
```

Rate limit error (`429`):

```json
{
  "error": "Too many requests. Please try again later."
}
```

Current rate limit:

- 10 requests per minute per IP address
- Limit metadata is returned using `X-RateLimit-Limit`, `X-RateLimit-Remaining`, and `X-RateLimit-Reset` headers
- When limited, `Retry-After` is returned in seconds

**Running the Project**

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the project.




