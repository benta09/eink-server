<script setup lang="ts">
    import { Cropper } from 'vue-advanced-cropper';
    import 'vue-advanced-cropper/dist/style.css'
    import { clearToken, getCurrentImageName } from './github';
    import { ref } from 'vue'
    
    const modalOpen = ref(false)
    const fileInput = ref<HTMLInputElement | null>(null)
    const selectedImageUrl = ref<string | null>(null)
    const cropperRef = ref<InstanceType<typeof Cropper> | null>(null)

    function logout() {
        clearToken()
        window.location.href = "/eink-server/"
    }

    async function loadCurrentImage() {
        const currentImgName = await getCurrentImageName()
    }

    function selectFile(event: Event) {
        const input = event.target as HTMLInputElement
        const file = input.files?.[0]
        if (!file) return
        if (selectedImageUrl.value) {
            URL.revokeObjectURL(selectedImageUrl.value)
        }
        selectedImageUrl.value = URL.createObjectURL(file)
        modalOpen.value = true
        input.value = ''
    }

    function rotateCropped(degrees: number) {
        console.log(degrees)
        cropperRef.value?.rotate(degrees)
    }
    
    loadCurrentImage()
</script>

<template>
    <v-app>
        <v-main>
            <v-row>
                <v-col cols="12" class="d-flex justify-center position-relative">
                    <h2 class="text-headline-large">Dashboard</h2>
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
            >♥️</v-divider>
            <v-row class="mt-4">
                <v-col cols="12">
                    <div class="mx-auto mb-2" style="width: 30%; min-width: 250px;">
                        <v-divider variant="dotted" :thickness="4" style=""><span style="text-transform: uppercase; letter-spacing: 0.12em; font-size: 0.85rem;">Current Image</span></v-divider>
                    </div>
                    <v-img
                        src="https://s2.qwant.com/thumbr/474x790/5/2/6a7b7c3cce3db6f411ac030c056f60058957b930d640d41f9c281d4c5fc718/OIP.Xz2IE0yMq7c-6DTGWZ5PnQHaMW.jpg?u=https%3A%2F%2Ftse.mm.bing.net%2Fth%2Fid%2FOIP.Xz2IE0yMq7c-6DTGWZ5PnQHaMW%3Fpid%3DApi&q=0&b=1&p=0&a=0"
                        :aspect-ratio="480 / 800"
                        width="100%"
                        max-width="480"
                        max-height="800"
                        class="mx-auto"
                        cover
                    />           
                </v-col>
            </v-row>
            <v-row class="mt-4 pb-16">
                <v-col cols="12" class="d-flex justify-center">
                    <v-hover v-slot="{ isHovering, props }">
                        <input
                            ref="fileInput"
                            type="file"
                            accept="image/*"
                            class="d-none"
                            @change="selectFile"
                        >
                        <v-btn 
                            v-bind="props"
                            width=50% 
                            height=4rem 
                            prepend-icon="mdi-upload"
                            :elevation="isHovering ? 120 : 2"
                            :variant="isHovering ? 'outlined' : 'elevated'"
                            @click="fileInput?.click()"
                        >Upload New Image</v-btn>
                    </v-hover>
                    <v-dialog v-model="modalOpen" max-width="600">
                        <v-card title="Crop Image">
                            <v-card-text>
                                <cropper
                                    class="cropper"
                                    ref="cropperRef"
                                    :src="selectedImageUrl"
                                    :stencil-props="{aspectRatio: 480/800}"
                                    :canvas="{ width: 480, height: 800 }"
                                ></cropper>
                            </v-card-text>
                            <v-card-actions>
                                <v-btn 
                                    class="mb-2 ml-2 mt-0"
                                    icon="mdi-rotate-left"
                                    size="x-large"
                                    density="compact"
                                    @click="rotateCropped(-90)"
                                ></v-btn>
                                <v-btn 
                                    class="mb-2 ml-0 mt-0"
                                    icon="mdi-rotate-right"
                                    size="x-large"
                                    density="compact"
                                    @click="rotateCropped(90)"
                                ></v-btn>
                                <v-spacer></v-spacer>
                                <v-btn color="success" variant="tonal" prepend-icon="mdi-check" size="large">Confirm</v-btn>
                                <v-btn color="error" variant="tonal" prepend-icon="mdi-close" size="large" @click="modalOpen = false">Close</v-btn>
                            </v-card-actions>
                        </v-card>
                    </v-dialog>
                </v-col>
            </v-row>
        </v-main>
    </v-app>
</template>

<style scoped></style>