<template>
  <q-page class="auth-container">
    <q-card style="width: 90%; max-width: 400px">
      <BrandComponent />
      <h2 class="full-width text-center text-h4 text-uppercase text-grey-8">
        Entrar
      </h2>
      <q-form class="flex column q-gutter-md q-px-md q-py-md">
        <q-input
          v-model="email"
          :rules="[(val) => !!val || 'O email obrigatório']"
          label="Email"
          filled
          dense
          label-color="primary"
        />
        <q-input
          v-model="password"
          label="Senha"
          :rules="[(val) => !!val || 'A senha obrigatório']"
          filled
          dense
          :type="viewPass ? 'text' : 'password'"
          label-color="primary"
        >
          <template #append>
            <q-btn
              dense
              round
              flat
              color="secondary"
              :icon="viewPass ? 'visibility_off' : 'visibility'"
              @click="viewPass = !viewPass"
            />
          </template>
        </q-input>
        <div v-if="modules.passworRecover" class="text-right">
          Esqueceu a senha?
          <q-btn
            no-caps
            dense
            flat
            to="recover"
            label="Recupere"
            color="secondary"
          />
        </div>
        <q-btn label="Entrar" unelevated color="primary" @click="login" />
        <q-card bordered flat v-if="modules.allowRegister" class="text-center">
          Não tem cadastro?
          <q-btn
            no-caps
            size="sm"
            to="/register"
            unelevated
            label="Cadastre-se"
            color="secondary"
          />
        </q-card>
      </q-form>
    </q-card>
  </q-page>
</template>

<script setup>
import BrandComponent from "src/components/brandComponent.vue";
import useAuth from "./script";
const { modules, email, password,viewPass, login } = useAuth();
</script>

<style src="./style.scss" lang="scss"></style>
