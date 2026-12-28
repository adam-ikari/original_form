import DefaultTheme from 'vitepress/theme'
import DishList from './components/DishList.vue'
import './style.css'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('DishList', DishList)
  }
}
