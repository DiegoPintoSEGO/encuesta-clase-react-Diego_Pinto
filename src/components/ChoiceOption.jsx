const ChoiceOption = ({ questionId, option }) => (
  <p className="choice-option">
    <input
      id={`question-${questionId}-${option.value}`}
      name={`question-${questionId}`}
      type="radio"
      value={option.value}
    />
    <label htmlFor={`question-${questionId}-${option.value}`}>{option.label}</label>
  </p>
);

export default ChoiceOption;