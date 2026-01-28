import styles from "./app.module.css";
import { useRef, useEffect } from "react";
import * as yup from "yup";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { Field } from "./components/Field.jsx"


function App() {
    const onSubmitButtonRef = useRef(null);

    const registrationSchema = yup.object().shape({
        email: yup
            .string()
            .required("Введите email")
            .email("Адрес электронной почты введен некорректно"),
        password: yup
            .string()
            .required("Введите пароль")
            .min(8, "Минимальная длина пароля 8 символов")
            .matches(
                /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/,
                "Пароль должен содержать минимум одну цифру, и одну букву",
            ),
        passwordConfirm: yup.string().required('Повторите пароль').oneOf([yup.ref('password')], 'Пароли не совпадают'),})

        const {
            register,
            handleSubmit,
            formState: { isValid, errors },
        } = useForm({
            defaultValues: {
                email: '',
                password: '',
                passwordConfirm: '',
            },
            resolver: yupResolver(registrationSchema),
            mode: 'onTouched',
        });

    useEffect(() => {
        if (isValid) {
            onSubmitButtonRef.current.focus();
        }
    }, [isValid]);

    const onSubmit = ({email, password}) => {
        console.log("email:", email, "password:", password);
    };

    return (
        <div className={styles.app}>
            <form className={styles.form} onSubmit={(handleSubmit(onSubmit))}>

                <Field
                    className={styles["form-element"]}
                    type="text"
                    placeholder="Ваш email"
                    error={errors.email?.message}
                    {...register("email")}
                />
                <Field
                    className={styles["form-element"]}
                    type="password"
                    placeholder="Ваш пароль"
                    error={errors.password?.message}
                    {...register("password")}
                />
                <Field
                    className={styles["form-element"]}
                    type="password"
                    placeholder="Повторите пароль"
                    error={errors.passwordConfirm?.message}
                    {...register("passwordConfirm")}
                />
                <button
                    className={styles.button}
                    type="submit"
                    ref={onSubmitButtonRef}
                    disabled={!isValid}
                >
                    Зарегистрироваться
                </button>
            </form>
        </div>
    );

}
export default App;