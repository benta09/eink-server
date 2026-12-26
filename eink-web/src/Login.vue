<script setup lang="ts">
    import { verifyToken, saveToken } from './github'
    import { ref } from 'vue'

    const show = ref(false)
    const password = ref('')
    const errorMessage = ref('')

    const loading = ref(false)
    
    async function submitToken() {
        loading.value = true
        const correctToken = await verifyToken(password.value)
        if (!correctToken) {
            loading.value = false
            errorMessage.value = 'Invalid Token. Try Again'
            return
        }
        console.log("Valid Token")
        saveToken(password.value)
        window.location.href='/eink-server/'
    }
</script>

<template>
    <v-app>
        <v-main>
            <v-row class="d-flex justify-center">
                <v-col cols="11" md="10" lg="8" class="d-flex flex-column align-center">
                    <h2 class="text-headline-large">Login</h2>
                    <p class="text-body-large mt-5">Enter Token</p>
                    <v-text-field
                        autofocus 
                        class="w-100"
                        v-model="password"
                        clearable
                        :append-icon="show ? 'mdi-eye' : 'mdi-eye-off'"
                        :type="show ? 'text' : 'password'"
                        :error-messages="errorMessage"
                        label="Private Token for Image Server"
                        @click:append="show = !show"
                        @keydown.enter="submitToken"
                    ></v-text-field>
                    <v-btn
                        class="mt-2"
                        v-if="password"
                        :loading="loading"
                        @click="submitToken"
                    >Submit</v-btn>
                </v-col>
            </v-row>
        </v-main>
    </v-app>
</template>

<style scoped></style>