const ChoiceOption = ({ questionId, option, checked, onAnswer }) => {
  const handleChange = () => {
    onAnswer(questionId, option.value);
  };

  return (
    <p className="choice-option">
      <input
        id={`question-${questionId}-${option.value}`}
        name={`question-${questionId}`}
        type="radio"
        value={option.value}
        checked={checked}
        onChange={handleChange}
      />
      <label htmlFor={`question-${questionId}-${option.value}`}>{option.label}</label>
    </p>
  );
};

export default ChoiceOption;