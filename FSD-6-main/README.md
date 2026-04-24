# Form Handling and Validation Experiment

## Aim
Demonstrate comprehensive form handling with Material-UI components, implementing client-side validation for various input types including text fields, radio buttons, checkboxes, and form submission.

## Steps
1. Clone the Vite/React template
2. Install dependencies: `npm install`
3. Replace `package.json` with the provided one
4. Copy `UserRegistrationForm.jsx` and `FormApp.jsx` to your project
5. Update your main `App.jsx` to use `FormApp.jsx` content (or import the form component)
6. Run dev server: `npm run dev`
7. Test the form by:
   - Trying to submit without filling fields (validation errors appear)
   - Entering invalid data (email format, phone format, age range)
   - Clearing errors by typing in fields
   - Successfully submitting valid data (check console)

## Theory

**What is Form Validation?**  
Form validation is the process of checking user input to ensure it meets specific criteria before processing. It prevents invalid data submission and improves user experience by providing immediate feedback.

**Types of Validation:**
- **Built-in HTML5 Validation**: Browser-native validation (required, type, min, max, pattern)
- **Custom JavaScript Validation**: Custom logic for complex rules (regex patterns, cross-field validation)
- **Real-time Validation**: Instant feedback as users type
- **Submit-time Validation**: Comprehensive check before form submission

**Why Validate Forms?**
- Ensures data quality and integrity
- Improves user experience with clear error messages
- Prevents malformed data from reaching the backend
- Reduces server load by catching errors client-side
- Provides immediate feedback instead of delayed server responses

## Learning Outcomes

1. **MUI Component Integration** - Understand how to use Material-UI form components (TextField, Radio, Checkbox, Button) and their props for styling and behavior control

2. **State Management in Forms** - Learn to manage complex form state with React hooks, handle different input types (text, number, radio, checkbox), and update state efficiently

3. **Validation Implementation** - Implement multiple validation strategies: required fields, format validation (email, phone), range validation (age), custom rules, and conditional validation

4. **Error Handling & UX** - Display inline error messages, clear errors on user interaction, provide helpful hints, and show success feedback after submission