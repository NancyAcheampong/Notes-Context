import React, { useReducer } from "react";
import TextInputs from "../inputs/textInputs/TextInputs";
import TextAreaInput from "../inputs/textAreaInput/TextAreaInput";
import SelectInputs from "../inputs/selectInputs/SelectInputs";
import { useNoteProvider } from "../../context/NoteProvider";

// import styles from "./NoteForm.module.css";

export type Note = {
  id: number;
  title: string;
  description: string;
  priority: "Low" | "Medium" | "High";
  category: "Work" | "Personal" | "Other";
};

type FormState = {
  formData: Omit<Note, "id">;
  isFormVisible: boolean;
};

export type FormAction =
  | { type: "UPDATE_FIELD"; field: string; value: string }
  | { type: "TOGGLE_FORM_VISIBILITY" }
  | { type: "RESET_FORM" };

const InitialFormState: FormState = {
  formData: {
    title: "",
    description: "",
    priority: "Low",
    category: "Work",
  },
  isFormVisible: false,
};


const formReducer = (state: FormState, action: FormAction): FormState => {
  switch (action.type) {
    case "UPDATE_FIELD":
      return {
        ...state,
        formData: { ...state.formData, [action.field]: action.value },
      };
    case "TOGGLE_FORM_VISIBILITY": {
      return { ...state, isFormVisible: !state.isFormVisible };
    }
    default:
      return state;
  }
};

const NoteForm = () => {
  const [state, dispatch] = useReducer(formReducer, InitialFormState);

  const { addNote } = useNoteProvider()

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    dispatch({
      type: "UPDATE_FIELD",
      field: e.target.name,
      value: e.target.value,
    });


  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // if (!state.formData.title || !state.formData.description) {
    // alert("Please fill in all required fields.");
    // return;
    // }

    const newNote: Note = {
      id: Date.now(),
      ...state.formData,
    };

    addNote(newNote);
    dispatch({ type: "RESET_FORM" });
  };
  return (
    <div>
      <button
        onClick={() => dispatch({ type: "TOGGLE_FORM_VISIBILITY" })}
        className="toggle-button"
      >
        {state.isFormVisible ? "Close" : "Add New Note"}
      </button>

      {state.isFormVisible && (
        <form className="note-form" onSubmit={handleSubmit}>
          <TextInputs
            label="Title"
            name="title"
            value={state.formData.title}
            onChange={handleChange}
            required
          />
          <TextAreaInput
            label="Description"
            name="description"
            value={state.formData.description}
            onChange={handleChange}
            required
          />
          <SelectInputs
            label="Priority"
            name="priority"
            value={state.formData.priority}
            onChange={handleChange}
            options={[
              { value: "Low", label: "Low" },
              { value: "Medium", label: "Medium" },
              { value: "High", label: "High" },
            ]}
          />
          <SelectInputs
            label="Category"
            name="category"
            value={state.formData.category}
            onChange={handleChange}
            options={[
              { value: "Work", label: "Work" },
              { value: "Personal", label: "Personal" },
              { value: "Other", label: "Other" },
            ]}
          />
          <button type="submit" className="submitButton">
            Add Note
          </button>
        </form>
      )}
    </div>
  );
};

export default NoteForm;
