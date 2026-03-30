import { useState } from 'react';

function Task1() {
  const [count, setCount] = useState(0);
  const increment = () => setCount(count + 1);
  const decrement = () => setCount(count - 1);
  const reset = () => setCount(0);

  return (
    <div>
      <h3>Задание 1: Счётчик с кнопкой «Сброс»</h3>
      <p>Текущее значение: {count}</p>
      <button onClick={increment}>+1</button>
      <button onClick={decrement}>-1</button>
      <button onClick={reset}>Сброс</button>
    </div>
  );
}

function Task2() {
  const [bgColor, setBgColor] = useState('white');
  const setRed = () => setBgColor('red');
  const setBlue = () => setBgColor('blue');

  return (
    <div>
      <h3>Задание 2: Переключатель цвета фона</h3>
      <div style={{ padding: '20px', backgroundColor: bgColor, border: '1px solid #ccc' }}>
        <h2>Цвет фона: {bgColor}</h2>
        <button onClick={setRed}>Красный</button>
        <button onClick={setBlue}>Синий</button>
      </div>
    </div>
  );
}

function Task3() {
  const [text, setText] = useState('');
  const handleChange = (event) => setText(event.target.value);

  return (
    <div>
      <h3>Задание 3: Поле ввода с отображением текста</h3>
      <input type="text" placeholder="Введите текст" value={text} onChange={handleChange} />
      <p>Вы ввели: {text}</p>
    </div>
  );
}

function Task4() {
  const [showPassword, setShowPassword] = useState(false);
  const [password, setPassword] = useState('');
  const toggleVisibility = () => setShowPassword(!showPassword);
  const handleChange = (event) => setPassword(event.target.value);

  return (
    <div>
      <h3>Задание 4: Показ/скрытие пароля</h3>
      <input
        type={showPassword ? 'text' : 'password'}
        placeholder="Введите пароль"
        value={password}
        onChange={handleChange}
      />
      <button onClick={toggleVisibility}>{showPassword ? 'Скрыть пароль' : 'Показать пароль'}</button>
    </div>
  );
}

function Task5() {
  const [status, setStatus] = useState('Онлайн');
  const toggleStatus = () => setStatus(status === 'Онлайн' ? 'Офлайн' : 'Онлайн');

  return (
    <div>
      <h3>Задание 5: Переключатель статуса пользователя</h3>
      <p>Пользователь: <strong>Анна</strong> — статус: {status}</p>
      <button onClick={toggleStatus}>Переключить статус</button>
    </div>
  );
}

export default function App() {
  return (
    <div>
      <Task1 />
      <Task2 />
      <Task3 />
      <Task4 />
      <Task5 />
    </div>
  );
}