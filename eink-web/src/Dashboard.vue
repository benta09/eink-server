<script setup lang="ts">
    import { clearToken } from './github';
    
    function logout() {
        clearToken()
        window.location.href = "/eink-server/"
    }
</script>

<template>
    <v-app>
        <v-main>
            <v-row>
                <v-col cols="12" class="d-flex justify-center position-relative">
                    <h2 class="text-headline-large">E-Ink Dashboard</h2>
                    <v-btn 
                        class="right-0 position-absolute mr-5 mt-5"
                        icon="mdi-logout"
                        title="Clear Image-Server-Token from localStorage and log out"
                        @click="logout"
                    ></v-btn>
                </v-col>
            </v-row>
            <v-divider 
                class="mx-4"
                gradient
                :thickness="2"
            >🟢 Online</v-divider>
        </v-main>
    </v-app>
</template>

<style scoped></style>