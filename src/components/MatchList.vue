<template>
    <div>
        <h2>⚽ Live Scores</h2>

        <p v-if="loading">Loading...</p>
        <p v-if="error">❌ Failed to load data</p>

        <MatchItem v-for="match in matches" :key="match.id" :match="match" />
    </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from "vue";
import MatchItem from "./MatchItem.vue";
import { getMatches } from "../services/api";

const matches = ref([]);
const loading = ref(false);
const error = ref(false);

let interval = null;

const loadMatches = async () => {
    try {
        loading.value = true;
        error.value = false;

        matches.value = await getMatches();
    } catch (e) {
        error.value = true;
    } finally {
        loading.value = false;
    }
};

onMounted(async () => {
    await loadMatches();

    // auto reload mỗi 15s (live score)
    interval = setInterval(loadMatches, 15000);
});

onUnmounted(() => {
    clearInterval(interval);
});
</script>