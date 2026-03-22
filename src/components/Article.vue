<template lang="">
    <div class="container mx-auto mt-10">
        
        <h2 class="mb-2 text-lg font-medium text-heading">Danh sách bài viết:</h2>
        <ul class="max-w-md space-y-1 text-body list-inside">
            <li v-for="article in articleStore.articles" class="flex items-center">
                <svg class="w-4 h-4 text-fg-success me-1.5 shrink-0" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.5 11.5 11 14l4-4m6 2a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"/></svg>
                {{ article.title }}
            </li>
        </ul>

        <div class="mt-3 flex gap-1">
            <button @click="articleStore.fetchArticles(currentPage - 1)" class="border-[1px] border-gray-300 px-2 py-1 rounded-xs">Trang trước</button>
            <button @click="articleStore.fetchArticles(currentPage + 1)" class="border-[1px] border-gray-300 px-2 py-1 rounded-xs">Trang tiếp</button>
        </div>

    </div>
</template>
<script setup>
import { onMounted } from 'vue'
import { useArticleStore } from '../store/articleStore';
import { storeToRefs } from 'pinia';

const articleStore = useArticleStore()
const { articles, loadding, currentPage, lastPage } = storeToRefs(articleStore)

onMounted(() => {
    articleStore.fetchArticles()
})
</script>