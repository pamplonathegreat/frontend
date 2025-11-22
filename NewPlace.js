const [formState, inputHandler] = useForm(
  {
    title: { value: '', isValid: false },
    description: { value: '', isValid: false },
    address: { value: '', isValid: false },
    image: { value: null, isValid: false } // <- added
  },
  false
);

<ImageUpload id="image" onInput={inputHandler} errorText="Please provide an image." />

const placeSubmitHandler = async event => {
  event.preventDefault();
  try {
    const formData = new FormData();
    formData.append('title', formState.inputs.title.value);
    formData.append('description', formState.inputs.description.value);
    formData.append('address', formState.inputs.address.value);
    formData.append('creator', auth.userId);
    formData.append('image', formState.inputs.image.value);

    await sendRequest(
      process.env.REACT_APP_BACKEND_URL + '/api/places',
      'POST',
      formData
    );
    // redirect / success
  } catch (err) {}
};
