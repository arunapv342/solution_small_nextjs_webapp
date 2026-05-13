This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/pages/api-reference/create-next-app).

## Requirements
- Node.js 18.18 or later


## Running app

First, install dependencies:
```bash
npm install
```

To run app (with live reload)
```bash
npm run dev
```

## Running Playwright Tests

The Playwright UI can be run with the following command:
```bash
npm run playwright
```

Alternatively, the [Playwright VS Code extension](https://marketplace.visualstudio.com/items?itemName=ms-playwright.playwright) can be used. Tests should appear in the Test Explorer.

## OpenAPI Specification/Swagger UI
- OpenAPI specification is automatically generated and available at http://localhost:3000/api/doc
- Swagger UI pointing at the API spec is available at http://localhost:3000/swagger-ui.html

###Automation Readme

Bugs or defects
1.	Delete API returns 404 for valid deletion
2.	Start Date cannot be cleared easily 
3.	Multi select dropdown returns ‘AND’ results , not OR
4.	Upload Dare not displayed on UI
5.	No scrollbar for dropdown when items grow in size
Testability concerns
1.	Can have a clear option to clear all the values
2.	Submit image doesn’t give any user message
Suggestions
1.	Upload date is able to pass, which should be taken as current date by default

How to install dependencies and run both projects
-----------------------------------------------------------------------------------------------------------
For Playwright tests
Dependencies:
Need to have node.js and playwright installed
IDE used: VS Code
Navigate to project path and run using testname or tag
Using testname : npx playwright test tests/e2e-tests/api-delete-image.spec.ts
runs all tests with tag ui : npx playwright test --grep “@ui”
for running e2e tests : npx playwright test --grep “@e2e”
for running integration tests :  npx playwright test --grep “@integration”

Tests are placed under 3 folders
1.	E2e tests – coverage : POST/GET/DEETE APIs
2.	Integration tests – coverage : API mocking (image upload scenario and search scenario)
3.	Ui tests – coverage : search by title and keyword 

Note: values used in test-data.json should be referred for repeated runs
-----------------------------------------------------------------------------------------------------------
For C# API Project:

Dependencies:
IDE used: VS Code
Installed dotnet sdk-10.0.300
dotnet add package FluentAssertions
dotnet restore

Execution:
Precondition: Keep the App running in PowerShell (Run command npm run dev in the PowerShell)
Navigate to project path ApiTests.CSharp
Run tests using command ‘dotnet test’

