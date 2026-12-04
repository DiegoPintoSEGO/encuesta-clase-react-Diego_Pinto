const ChoiceOption = ({ questionId, option }) => {
  const handleChange = () => {
    console.log(`Pregunta ${questionId}: ${option.value}`);
  };

  return (
    <p className="choice-option">
      <input
        id={`question-${questionId}-${option.value}`}
        name={`question-${questionId}`}
        type="radio"
        value={option.value}
        onChange={handleChange}
      />
      <label htmlFor={`question-${questionId}-${option.value}`}>{option.label}</label>
    </p>
  );
};

export default ChoiceOption;