import { useState } from "react";
import {
  Box,
  TextField,
  Button,
  FormControl,
  FormLabel,
  FormControlLabel,
  Radio,
  RadioGroup,
  Checkbox,
  FormGroup,
  FormHelperText,
  Typography,
  Paper,
  Alert,
} from "@mui/material";

const UserRegistrationForm = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    age: "",
    gender: "",
    interests: [],
    terms: false,
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  // Validation functions
  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validatePhone = (phone) => {
    const phoneRegex = /^\d{10}$/;
    return phoneRegex.test(phone);
  };

  const validateForm = () => {
    const newErrors = {};

    // Required field validations
    if (!formData.firstName.trim()) {
      newErrors.firstName = "First name is required";
    } else if (formData.firstName.length < 2) {
      newErrors.firstName = "First name must be at least 2 characters";
    }

    if (!formData.lastName.trim()) {
      newErrors.lastName = "Last name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!validateEmail(formData.email)) {
      newErrors.email = "Invalid email format";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!validatePhone(formData.phone)) {
      newErrors.phone = "Phone must be 10 digits";
    }

    if (!formData.age) {
      newErrors.age = "Age is required";
    } else if (formData.age < 18 || formData.age > 100) {
      newErrors.age = "Age must be between 18 and 100";
    }

    if (!formData.gender) {
      newErrors.gender = "Please select a gender";
    }

    if (formData.interests.length === 0) {
      newErrors.interests = "Select at least one interest";
    }

    if (!formData.terms) {
      newErrors.terms = "You must accept terms and conditions";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" && name === "terms" ? checked : value,
    }));

    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleInterestChange = (e) => {
    const { value, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      interests: checked
        ? [...prev.interests, value]
        : prev.interests.filter((item) => item !== value),
    }));

    if (errors.interests) {
      setErrors((prev) => ({ ...prev, interests: "" }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(false);

    if (validateForm()) {
      console.log("Form submitted successfully:", formData);
      setSubmitted(true);
      // Reset form
      setTimeout(() => {
        setFormData({
          firstName: "",
          lastName: "",
          email: "",
          phone: "",
          age: "",
          gender: "",
          interests: [],
          terms: false,
        });
        setSubmitted(false);
      }, 3000);
    }
  };

  return (
    <Box sx={{ maxWidth: 600, margin: "2rem auto", padding: 2 }}>
      <Paper elevation={3} sx={{ padding: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          User Registration Form
        </Typography>
        <Typography variant="body2" color="text.secondary" paragraph>
          Fill out all fields with proper validation
        </Typography>

        {submitted && (
          <Alert severity="success" sx={{ mb: 3 }}>
            Form submitted successfully! Check console for data.
          </Alert>
        )}

        <form onSubmit={handleSubmit}>
          {/* Text Fields */}
          <TextField
            fullWidth
            label="First Name"
            name="firstName"
            value={formData.firstName}
            onChange={handleChange}
            error={!!errors.firstName}
            helperText={errors.firstName || "Required, min 2 characters"}
            margin="normal"
            required
          />

          <TextField
            fullWidth
            label="Last Name"
            name="lastName"
            value={formData.lastName}
            onChange={handleChange}
            error={!!errors.lastName}
            helperText={errors.lastName || "Required"}
            margin="normal"
            required
          />

          <TextField
            fullWidth
            label="Email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            error={!!errors.email}
            helperText={errors.email || "Valid email required"}
            margin="normal"
            required
          />

          <TextField
            fullWidth
            label="Phone Number"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            error={!!errors.phone}
            helperText={errors.phone || "10 digit number"}
            margin="normal"
            required
          />

          <TextField
            fullWidth
            label="Age"
            name="age"
            type="number"
            value={formData.age}
            onChange={handleChange}
            error={!!errors.age}
            helperText={errors.age || "Must be 18-100"}
            margin="normal"
            required
            inputProps={{ min: 18, max: 100 }}
          />

          {/* Radio Buttons */}
          <FormControl
            component="fieldset"
            margin="normal"
            error={!!errors.gender}
            required
          >
            <FormLabel component="legend">Gender</FormLabel>
            <RadioGroup
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              row
            >
              <FormControlLabel value="male" control={<Radio />} label="Male" />
              <FormControlLabel
                value="female"
                control={<Radio />}
                label="Female"
              />
            </RadioGroup>
            {errors.gender && <FormHelperText>{errors.gender}</FormHelperText>}
          </FormControl>

          {/* Checkboxes */}
          <FormControl
            component="fieldset"
            margin="normal"
            error={!!errors.interests}
            required
          >
            <FormLabel component="legend">
              Interests (Select at least one)
            </FormLabel>
            <FormGroup>
              <FormControlLabel
                control={
                  <Checkbox
                    value="sports"
                    checked={formData.interests.includes("sports")}
                    onChange={handleInterestChange}
                  />
                }
                label="Sports"
              />
              <FormControlLabel
                control={
                  <Checkbox
                    value="music"
                    checked={formData.interests.includes("music")}
                    onChange={handleInterestChange}
                  />
                }
                label="Music"
              />
              <FormControlLabel
                control={
                  <Checkbox
                    value="technology"
                    checked={formData.interests.includes("technology")}
                    onChange={handleInterestChange}
                  />
                }
                label="Technology"
              />
              <FormControlLabel
                control={
                  <Checkbox
                    value="reading"
                    checked={formData.interests.includes("reading")}
                    onChange={handleInterestChange}
                  />
                }
                label="Reading"
              />
            </FormGroup>
            {errors.interests && (
              <FormHelperText>{errors.interests}</FormHelperText>
            )}
          </FormControl>

          {/* Terms Checkbox */}
          <FormControl error={!!errors.terms} margin="normal" required>
            <FormControlLabel
              control={
                <Checkbox
                  name="terms"
                  checked={formData.terms}
                  onChange={handleChange}
                />
              }
              label="I accept the terms and conditions"
            />
            {errors.terms && <FormHelperText>{errors.terms}</FormHelperText>}
          </FormControl>

          {/* Submit Button */}
          <Box sx={{ mt: 3 }}>
            <Button
              type="submit"
              variant="contained"
              color="primary"
              size="large"
              fullWidth
            >
              Submit
            </Button>
          </Box>
        </form>
      </Paper>
    </Box>
  );
};

export default UserRegistrationForm;
