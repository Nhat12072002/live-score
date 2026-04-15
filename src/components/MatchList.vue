<template>
    <div>
        <h2>⚽ Live Scores</h2>
        <MatchItem v-for="match in matches" :key="match.id" :match="match" />
    </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import MatchItem from "./MatchItem.vue";
import { getMatches } from "../services/api";

const matches = ref([]);

onMounted(async () => {
    matches.value = await getMatches();
});
</script>