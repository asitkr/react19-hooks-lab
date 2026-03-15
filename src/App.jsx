import './App.css';
import Counter from './components/Counter';
import FocusInput from './components/FocusInput';
import FormExample from './components/FormExample';
import LayoutExample from './components/LayoutExample';
import ReducerCounter from './components/ReducerCounter';
import SearchList from './components/SearchList';
import ThemeToggle from './components/ThemeToggle';
import TransitionSearch from './components/TransitionSearch';

const App = () => {

  return (
    <div className="min-h-screen p-10 bg-white dark:bg-gray-900 dark:text-white space-y-6">

      <h1 className="text-3xl font-bold">
        React 19 Hooks Demo
      </h1>

      <ThemeToggle />
      <Counter />
      <ReducerCounter />
      <FocusInput />
      <SearchList />
      <TransitionSearch />
      <FormExample />
      <LayoutExample />
    </div>
  )
}

export default App
