import { useForm} from "react-hook-form";
import styles from './DynamicForm.module.css';


const MIN_LENGTH = 5;

function DynamicForm() {
    const {
      register,
      handleSubmit,
      watch,
      formState: {errors}     
    } = useForm({
        mode: 'onChange'
    });

    const firstFieldValue = watch('firstField', '');

    const showSecondField = firstFieldValue.length >= MIN_LENGTH;

    const onSubmit = (data) => {
        console.log('Данные формы:', data)
        alert('Форма успешно отправлена!\n' + JSON.stringify(data, null, 2));    
    };

    return (
    <div className={styles.formContainer}>
      <form onSubmit={handleSubmit(onSubmit)}>
    
        <div className={styles.fieldGroup}>

          <label className={styles.label} htmlFor="firstField">
            First Field
          </label>

          <input
            id="firstField"
            className={styles.input}
            type="text"
            {...register('firstField', {
              required: 'Обязательное поле',
              minLength: {
                value: MIN_LENGTH,
                message: `Минимальная длина — ${MIN_LENGTH} символов`
              }
            })}
          />

          {errors.firstField && (
            <span className={styles.error}>{errors.firstField.message}</span>
          )}
          
        </div>

        {/* Второе поле */}
        {showSecondField && (
          <div className={styles.fieldGroup}>
            <label className={styles.label} htmlFor="secondField">
              Second Field
            </label>
            <input
              id="secondField"
              className={styles.input}
              type="text"
              {...register('secondField', {
                required: 'Обязательное поле'
              })}
            />
            {errors.secondField && (
              <span className={styles.error}>{errors.secondField.message}</span>
            )}
          </div>
        )}

        <button type="submit" className={styles.submitBtn}>
          Submit
        </button>
      </form>
    </div>
  );
}

export default DynamicForm;


