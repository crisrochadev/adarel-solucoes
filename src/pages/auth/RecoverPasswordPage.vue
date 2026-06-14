<template>
  <q-page class="auth-container">
    <q-card style="width: 90%; max-width: 400px">
      <BrandComponent />
      <h2 class="full-width text-center text-h4 text-uppercase text-grey-8">
        Entrar
      </h2>
      <p
        class="q-px-md text-center font-weight-light text-grey-8 text-subtitle1"
      >
        Enviaremos um link para recuperação de senha
      </p>
      <q-form class="flex column q-gutter-md q-px-md q-py-md">
        <q-input
          label="Digite seu e mail"
          v-model="email"
          filled
          dense
          label-color="primary"
          :rules="[(val) => !!val || 'O email obrigatório']"
        />
        <div class="text-right">
          Lembrou a senha?
          <q-btn
            no-caps
            dense
            flat
            to="/login"
            label="Entre"
            color="secondary"
          />
        </div>
        <q-btn label="Enviar" unelevated color="primary" @click="recover" />
      </q-form>
    </q-card>
  </q-page>
</template>

<script setup>
import BrandComponent from "src/components/brandComponent.vue";
import useAuth from "./script";
const {email, recover} = useAuth();
</script>

<style src="./style.scss" lang="scss"></style>
