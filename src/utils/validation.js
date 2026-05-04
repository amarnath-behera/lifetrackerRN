export const validateRegister = (data) => {
  let errors = {};

  // Name Validation
  if (!data.name) {
    errors.name = "Name is required";
  } else if (!/^[A-Za-z\s]+$/.test(data.name)) {
    errors.name = "Name should not contain numbers or special characters";
  } else if (data.name.length > 20) {
    errors.name = "Name should not exceed 20 characters";
  }

  // Email Validation
  if (!data.email) {
    errors.email = "Email is required";
  } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(data.email)) {
    errors.email = "Invalid email format";
  }

  // Mobile Validation (India)
  if (!data.mobile) {
    errors.mobile = "Mobile number is required";
  } else if (!/^[6-9]\d{9}$/.test(data.mobile)) {
    errors.mobile = "Enter valid 10-digit mobile number";
  }

  // Gender Validation
  if (!data.gender) {
    errors.gender = "Please select gender";
  }

  return errors;
  //password
  if (!data.password) {
    errors.password = "Password is required";
  } else if (data.password.length < 6) {
    errors.password = "Password must be at least 6 characters";
  }
};
