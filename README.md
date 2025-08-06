# gae-todo-fastapi

A simple To-Do list application built with FastAPI and Google Cloud Datastore, designed to be deployed on Google App Engine.

## Running Locally

1.  **Install dependencies:**

    ```bash
    pip install -r requirements.txt
    ```

2.  **Run the application:**

    ```bash
    uvicorn main:app --reload
    ```

    The application will be available at `http://127.0.0.1:8000`.

## Deploying to Google App Engine

1.  **Authenticate with Google Cloud:**

    ```bash
    gcloud auth login
    ```

2.  **Set your project:**

    ```bash
    gcloud config set project [YOUR_PROJECT_ID]
    ```

3.  **Deploy the application:**

    ```bash
    gcloud app deploy
    ```
