<template>
  <q-page class="auth-container">
    <q-card style="width: 90%; max-width: 400px">
      <div class="text-center column items-center">
        <BrandComponent />
        <h2 class="full-width text-center text-h4 text-uppercase text-grey-8 ">
          Cadastrar
        </h2>
        <q-form class="flex column q-gutter-xs q-px-md q-py-md full-width">
          <q-input
            v-model="name"
            label="Nome"
            :rules="[
              (val) =>
                (!!val &&
                  val.split(' ').length > 1 &&
                  val.split(' ')[1].length >= 2) ||
                'O nome completo é obrigatório',
            ]"
            filled
            dense
            label-color="primary"
          />
          <q-input
            v-model="email"
            label="Email"
            filled
            dense
            :rules="[(val) => !!val || 'O email obrigatório']"
            label-color="primary"
          />
          <q-input
            v-model="password"
            label="Senha"
            filled
            dense
            :rules="[
              (val) => !!val || 'A senha é obrigatória',
              (val) =>
                val.length >= 6 || 'A senha precisa ter no mínimo 6 caracteres',
              (val) =>
                /[a-z]/g.test(val) ||
                'A senha precisa ter no mínimo uma letra minúscula',
              (val) =>
                /[A-Z]/g.test(val) ||
                'A senha precisa ter no mínimo uma letra maiúscula',
              (val) =>
                /[0-9]/g.test(val) || 'A senha precisa ter no mínimo um número',
            ]"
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
          <q-input
            v-model="confirm_password"
            label="Confirme a Senha"
            filled
            dense
            :rules="[
              (val) => val === password || 'As senhas não são iguais',
            ]"
            :type="viewPassConfirm ? 'text' : 'password'"
            label-color="primary"
          >
            <template #append>
              <q-btn
                dense
                round
                flat
                color="secondary"
                :icon="viewPassConfirm ? 'visibility_off' : 'visibility'"
                @click="viewPassConfirm = !viewPassConfirm"
              />
            </template>
          </q-input>
          <q-btn label="Cadastrar" unelevated color="primary" @click="register"/>
          <q-card bordered flat class="text-center q-mt-md q-mb-md q-py-sm">
            Já tem cadastro?
            <q-btn
              no-caps
              to="/login"
              unelevated
              label="Entre"
              color="secondary"
              class="q-ml-md"
            />
          </q-card>
        </q-form>
      </div>
    </q-card>
  </q-page>
</template>

<script setup>
import BrandComponent from "src/components/brandComponent.vue";
import useAuth from "./script";
const {
  modules,
  viewPass,
  viewPassConfirm,
  name,
  email,
  password,
  confirm_password,
  register,
} = useAuth();
</script>

<style src="./style.scss" lang="scss"></style>
