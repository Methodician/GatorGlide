# Gator Glide 🐊

Gator Glide is an iterative development management console built with Next.js, Firebase, and Google's Generative AI. It helps you capture, process, and track your ideas from a simple brain dump to a fully documented task. Nifty!

## ✨ Features

- **AI-Powered Idea Processing**: Drop your raw, unstructured ideas, and our Genkit-powered AI agent will transform them into a structured format with a title, summary, and relevant labels.
- **Progress Console**: A central dashboard to view and manage all your ideas.
- **Status Tracking**: Track the status of each idea from "Triage" to "Closed".
- **Firebase Integration**: Ideas are stored and managed in Firestore for real-time updates.
- **Modern Tech Stack**: Built with the latest technologies including Next.js App Router, React Server Components, ShadCN UI, and Tailwind CSS.

## 🚀 Getting Started

This project is intended to be used within [Firebase Studio](https://firebase.google.com/studio).

### Prerequisites

- A Firebase project.
- Environment variables set up for Firebase and Google AI.

### Local Development

1.  **Install dependencies:**
    ```bash
    npm install
    ```

2.  **Set up environment variables:**
    Create a `.env.local` file in the root of the project and add your Firebase and Google AI credentials. You can get these from your Firebase project settings and Google AI Studio.

    ```
    NEXT_PUBLIC_FIREBASE_API_KEY=...
    NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=...
    NEXT_PUBLIC_FIREBASE_PROJECT_ID=...
    NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=...
    NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=...
    NEXT_PUBLIC_FIREBASE_APP_ID=...

    # You can get your API key from Google AI Studio
    GEMINI_API_KEY=...
    ```

3.  **Run the development server:**
    ```bash
    npm run dev
    ```

    Open [http://localhost:9002](http://localhost:9002) with your browser to see the result.

## 📁 Project Structure

-   `src/app/`: Next.js App Router pages and layouts.
-   `src/components/`: Reusable React components.
-   `src/lib/`: Core application logic, constants, and utilities.
-   `src/lib/firebase/`: Firebase configuration and Firestore service functions.
-   `src/ai/`: Genkit configuration and AI flows.

## 📝 Learn More

-   [Next.js Documentation](https://nextjs.org/docs)
-   [Firebase Documentation](https://firebase.google.com/docs)
-   [Genkit Documentation](https://firebase.google.com/docs/genkit)
-   [ShadCN UI](https://ui.shadcn.com/)
-   [Tailwind CSS](https://tailwindcss.com/)
