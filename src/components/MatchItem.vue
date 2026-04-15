<template>
    <div class="match">
        <div class="teams">
            <div class="team">
                <img :src="match.homeLogo" alt="" />
                <span>{{ match.home }}</span>
            </div>

            <strong class="score">{{ match.score }}</strong>

            <div class="team">
                <span>{{ match.away }}</span>
                <img :src="match.awayLogo" alt="" />
            </div>
        </div>

        <div class="time" :class="{ live: match.time === 'LIVE' }">
            {{ match.time }}
        </div>
    </div>
</template>

<script setup>
defineProps({
    match: Object
});
</script>

<style scoped>
.match {
    padding: 12px;
    border-bottom: 1px solid #ccc;
}

.teams {
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.team {
    display: flex;
    align-items: center;
    gap: 6px;
    width: 35%;
}

.team img {
    width: 20px;
    height: 20px;
}

.score {
    font-weight: bold;
}

.time {
    font-size: 12px;
    color: gray;
    margin-top: 5px;
}

.time.live {
    color: red;
    font-weight: bold;
}
</style>