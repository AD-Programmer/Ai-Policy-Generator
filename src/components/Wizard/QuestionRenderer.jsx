import Toggle from '../QuestionTypes/Toggle.jsx';
import ChipSelect from '../QuestionTypes/ChipSelect.jsx';
import Dropdown from '../QuestionTypes/Dropdown.jsx';
import TextInput from '../QuestionTypes/TextInput.jsx';
import DeptUseCases from '../QuestionTypes/DeptUseCases.jsx';

export default function QuestionRenderer({ question, answers, onChange }) {
  const val = answers[question.id];
  const update = (v) => onChange(question.id, v);

  switch (question.type) {
    case 'toggle':
      return (
        <Toggle
          label={question.label}
          hint={question.hint}
          value={val}
          onChange={update}
        />
      );

    case 'chipSelect':
      return (
        <ChipSelect
          label={question.label}
          hint={question.hint}
          options={question.options}
          selected={val || []}
          onChange={update}
          multi={question.multi !== false}
          allowCustom={question.allowCustom || false}
        />
      );

    case 'dropdown':
      return (
        <Dropdown
          label={question.label}
          hint={question.hint}
          options={question.options}
          value={val}
          onChange={update}
        />
      );

    case 'text':
      return (
        <TextInput
          label={question.label}
          hint={question.hint}
          value={val}
          onChange={update}
          placeholder={question.placeholder}
        />
      );

    case 'date':
      return (
        <TextInput
          label={question.label}
          hint={question.hint}
          value={val}
          onChange={update}
          type="date"
        />
      );

    case 'deptUseCases':
      return (
        <DeptUseCases
          departments={answers.departments || []}
          value={val || {}}
          onChange={update}
        />
      );

    default:
      return null;
  }
}
