import { lazy, Suspense, useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './assets/styles/App.css'

/* Components */
import HelloWorld from '@/components/Day1/HelloWorld'
import UserInfoCard from './components/Day3/UserInfoCard'
import WelCome from './components/Day4/WelCome'
import Temprature from './components/Day5/Temprature'
import TodoList from './components/Day5/TodoList'
import FormView from './components/Day7/FormView'
import TabContainer from './components/Day7/TabContainer'
import UseEffectCard from './components/Day8/UseEffectCard'
import UserProfileCard from './components/Day8/UserProfileCard'
import MyInput from './components/Day9/MyInpust'
import TodoBoard from './components/Day9/TodoBoard'
import FilterBoard from './components/Day9/FiltereBoard'
import VariableHight from './components/Day10/VariableHieght'
import DebouncedInput from './components/Day10/DebouncedInput'
import Counter from './components/Day10/Conuter'
import useTheme from './components/Day11/useTheme'
import ShowMe from './components/Day12/ShowMe'
import { NavLink, Route, Routes } from 'react-router'
import NotFound from './pages/NotFound'

const Home = lazy(() => import('./pages/Home'))
const About = lazy(() => import('./pages/About'))


function App() {
  const user = {
    name: 'Anzai'
  }
  //
  const [cardName, setCardName] = useState(0)
  const [count, setCount] = useState(0)
  //
  const [userId, setUserId] = useState(1)
  //
  const checkUserDetail = (uid) => {
    setUserId(() => uid)
  }
  //
  const switchCard = () => {
    setCardName(() => cardName === 0 ? 1 : 0)
  }
  //
  const { mode, toggle: toggleTheme } = useTheme()
  //
  return (
    <>
      <section id="center">
        <div className="hero">
          <img src={heroImg} className="base" width="170" height="179" alt="" />
          <img src={reactLogo} className="framework" alt="React logo" />
          <img src={viteLogo} className="vite" alt="Vite logo" />
        </div>
        <div>
          <h1>Get started</h1>
          <p>
            Edit <code>src/App.jsx</code> and save to test <code>HMR</code>
          </p>
        </div>
        <button
          type="button"
          className="counter"
          onClick={() => setCount((count) => count + 1)}
        >
          Count is {count}
        </button>
      </section>

      <div className="ticks"></div>

      <section id="next-steps">
        <div id="docs">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#documentation-icon"></use>
          </svg>
          <h2>Documentation</h2>
          <p>Your questions, answered</p>
          <ul>
            <li>
              <a href="https://vite.dev/" target="_blank">
                <img className="logo" src={viteLogo} alt="" />
                Explore Vite
              </a>
            </li>
            <li>
              <a href="https://react.dev/" target="_blank">
                <img className="button-icon" src={reactLogo} alt="" />
                Learn more
              </a>
            </li>
          </ul>
        </div>
        <div id="social">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#social-icon"></use>
          </svg>
          <h2>Connect with us</h2>
          <p>Join the Vite community</p>
          <ul>
            <li>
              <a href="https://github.com/vitejs/vite" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#github-icon"></use>
                </svg>
                GitHub
              </a>
            </li>
            <li>
              <a href="https://chat.vite.dev/" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#discord-icon"></use>
                </svg>
                Discord
              </a>
            </li>
            <li>
              <a href="https://x.com/vite_js" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#x-icon"></use>
                </svg>
                X.com
              </a>
            </li>
            <li>
              <a href="https://bsky.app/profile/vite.dev" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#bluesky-icon"></use>
                </svg>
                Bluesky
              </a>
            </li>
          </ul>
        </div>
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>
      <HelloWorld />
      <UserInfoCard />
      <WelCome userInfo={user} />
      <Temprature />
      <TodoList />
      <FormView />
      <TabContainer />
      <div>
        <button onClick={switchCard}>切换{cardName}</button>
      </div>
      {cardName === 1 ? <div>
        <button onClick={() => checkUserDetail(1)}>查看Leanne Graham的信息</button>
        <button onClick={() => checkUserDetail(2)}>查看Ervin Howell的信息</button>
        <button onClick={() => checkUserDetail(3)}>查看Clementine Bauch的信息</button>
      </div> : null}
      {cardName === 0 ? <UserProfileCard userId={userId} /> : <UseEffectCard />}
      <MyInput />
      <TodoBoard />
      {/* <FilterBoard /> */}
      <VariableHight />
      <DebouncedInput />
      <Counter />
      <div className="border">
        <button onClick={toggleTheme}>主题：{mode}</button>
      </div>
      <ShowMe />
      <nav>
        <NavLink to="/">首页</NavLink>
        {' · '}
        <NavLink to="/about">关于</NavLink>
      </nav>
      <Routes>
        <Route
          path="/"
          element={
            <Suspense fallback={<p>首页加载中...</p>}>
              <Home />
            </Suspense>
          }
        />
        <Route
          path="/about"
          element={
            <Suspense fallback={<p>关于页加载中...</p>}>
              <About />
            </Suspense>
          }
        />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  )
}

export default App
