// when switching mode to signup
setFormState(prevState => {
  return {
    ...prevState,
    inputs: {
      ...prevState.inputs,
      image: { value: null, isValid: false }
    }
  };
});

{!isLoginMode && (
  <ImageUpload
    center
    id="image"
    onInput={inputHandler}
    errorText="Please provide a profile image."
  />
)}


const authSubmitHandler = async event => {
  event.preventDefault();
  if (isLoginMode) {
    // login flow...
  } else {
    const formData = new FormData();
    formData.append('name', formState.inputs.name.value);
    formData.append('email', formState.inputs.email.value);
    formData.append('password', formState.inputs.password.value);
    formData.append('image', formState.inputs.image.value); // file object

    try {
      await sendRequest(
        process.env.REACT_APP_BACKEND_URL + '/api/users/signup',
        'POST',
        formData
      );
      // handle response
    } catch (err) {}
  }
};
