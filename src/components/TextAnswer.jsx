const TextAnswer = ({ questionId }) => {
  const handleChange = (event) => {
    console.log(`Pregunta ${questionId}: ${event.target.value}`);
  };

  return (
    <p className="text-answer">
      <label htmlFor={`question-${questionId}-answer`}>Tu respuesta</label>
      <textarea
        id={`question-${questionId}-answer`}
        name={`question-${questionId}`}
        rows={4}
        onChange={handleChange}
      />
    </p>
  );
};

export default TextAnswer;