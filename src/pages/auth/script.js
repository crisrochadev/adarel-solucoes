import { ref } from "vue";
import all_modules from "../../config/modules.json";
import { auth } from "src/boot/firebase";
import { useQuasar } from "quasar";
import errors from "../../config/errors.json";
import { updateProfile } from "firebase/auth";
import { createUserWithEmailAndPassword, sendPasswordResetEmail, signInWithEmailAndPassword } from "firebase/auth/web-extension";
import { useAuthentication } from "src/stores/authentication";
import { useRouter } from "vue-router";
export default function useAuth() {
  const modules = ref(all_modules);



  const viewPass = ref(false);
  const viewPassConfirm = ref(false);
  const name = ref(null);
  const email = ref(null);
  const password = ref(null);
  const confirm_password = ref(null);
  const q = useQuasar();
const router = useRouter()
  const authStore = useAuthentication();
  async function register() {
    q.loading.show();
    return await createUserWithEmailAndPassword(
      auth,
      email.value,
      password.value,
    )
      .then(async (userCredential) => {
        // Signed up
        const user = userCredential.user;
        authStore.user = user;
        return await updateProfile(auth.currentUser, {
          displayName: name.value,
        })
          .then(() => {
            q.loading.hide();
            router.push({name:modules.portalName || 'admin'})
            return true;
          })
          .catch((error) => {
            q.notify({
              message:
                errors[error.code] ||
                "Ocorreu um erro inesperado. Tente novamente.",
              color: "negative",
            });
            q.loading.hide();
            return false;
          });
      })
      .catch((error) => {
        q.notify({
          message:
            errors[error.code] ||
            "Ocorreu um erro inesperado. Tente novamente.",
          color: "negative",
        });
        q.loading.hide();
        return false;
      });
  }
 async function login() {
    q.loading.show();
    return await signInWithEmailAndPassword(
      auth,
      email.value,
      password.value,
    )
      .then(async (userCredential) => {
        // Signed up
        const user = userCredential.user;
        authStore.user = user;
        q.loading.hide();
        router.push({name:modules.portalName || 'admin'})
            return true;
      })
      .catch((error) => {
        q.notify({
          message:
            errors[error.code] ||
            "Ocorreu um erro inesperado. Tente novamente.",
          color: "negative",
        });
        q.loading.hide();
        return false;
      });
  }
   async function recover() {
    q.loading.show();
    return await sendPasswordResetEmail(
      auth,
      email.value,
    )
      .then(async () => {
        q.loading.hide();
          q.notify({
          message:"E-mail enviado com sucesso!",
          color: "positive",
        });
        router.push("/login")
            return true;
      })
      .catch((error) => {
        q.notify({
          message:
            errors[error.code] ||
            "Ocorreu um erro inesperado. Tente novamente.",
          color: "negative",
        });
        q.loading.hide();
        router.push({name:"login"})
        return false;
      });
  }
  return {
    modules,
    viewPass,
    viewPassConfirm,
    name,
    email,
    password,
    confirm_password,
    register,
    login,
    recover
  };
}
