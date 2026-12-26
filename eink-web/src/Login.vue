<script setup lang="ts">
    import { ref } from 'vue'

    const show = ref(false)
    const password = ref('')
    
    const loading = ref(false)
    
    function submitToken() {
        loading.value = true
    }
</script>

<template>
    <v-app>
        <v-main>
            <v-row>
                <v-col class="d-flex flex-column align-center">
                    <h2 class="text-headline-large">Login</h2>
                    <p class="text-body-large">Enter Token</p>
                    <v-text-field
                        autofocus 
                        class="w-50"
                        v-model="password"
                        :append-icon="show ? 'mdi-eye' : 'mdi-eye-off'"
                        :type="show ? 'text' : 'password'"
                        label="Private Token for Image Server"
                        @click:append="show = !show"
                    ></v-text-field>
                    <v-btn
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