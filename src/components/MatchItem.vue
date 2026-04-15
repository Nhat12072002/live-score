<template>
    <div class="match">
        <div class="teams">
            <span>{{ match.home }}</span>
            <strong>{{ match.score }}</strong>
            <span>{{ match.away }}</span>
        </div>
        <div class="time">{{ match.time }}</div>
    </div>
</template>

<script setup>
defineProps({
    match: Object
});
</script>

<style scoped>
.match {
    padding: 10px;
    border-bottom: 1px solid #ccc;
}

.teams {
    display: flex;
    justify-content: space-between;
}

.time {
    font-size: 12px;
    color: gray;
}
</style>