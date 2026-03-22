import { defineStore } from 'pinia'
import api from '../services/api'

export const useArticleStore = defineStore('article', {
    state: () => ({
        articles: [],
        loading: false,
        currentPage: 1,
        lastPage: 1
    }),
    getters: {
        
    },
    actions: {
        async fetchArticles(page = 1) {
            this.loading = true
            const rest = await api.get(`articles?page=${page}`)
            this.articles = rest.data.data
            this.loading = false
            this.currentPage = rest.data.current_page
            this.lastPage = rest.data.last_page
        }
    }
})