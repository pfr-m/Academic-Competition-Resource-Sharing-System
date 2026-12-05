<template>
  <section class="public-auth-card" aria-labelledby="auth-title">
    <div class="public-auth-heading">
      <div>
        <span class="public-auth-kicker">成员入口</span>
        <h2 id="auth-title">欢迎回来</h2>
        <p>登录后进入学科竞赛综合服务工作台</p>
      </div>
      <div class="public-auth-icon" aria-hidden="true">
        <el-icon><Key /></el-icon>
      </div>
    </div>

    <el-tabs v-model="activeAuthTab" class="auth-tabs" stretch>
      <el-tab-pane label="账号登录" name="password">
        <el-form label-position="top" @submit.prevent>
          <el-form-item label="账号">
            <el-input v-model="loginForm.username" :prefix-icon="User" placeholder="请输入学号或工号" />
          </el-form-item>
          <el-form-item label="密码">
            <el-input
              v-model="loginForm.password"
              :prefix-icon="Lock"
              type="password"
              show-password
              placeholder="请输入登录密码"
              @keyup.enter="emit('login')"
            />
            <div class="form-tip">密码为 6-18 位字母与数字组合</div>
          </el-form-item>
          <el-button type="primary" :loading="loading" @click="emit('login')">登录系统</el-button>
          <div class="auth-links">
            <span class="auth-register-hint">
              首次使用？可通过
              <button type="button" class="auth-inline-link" @click="activeAuthTab = 'register'">邮箱注册</button>
            </span>
            <el-button text type="primary" @click="resetDialogVisible = true">忘记密码？</el-button>
          </div>
        </el-form>
      </el-tab-pane>

      <el-tab-pane label="邮箱注册" name="register">
        <el-form label-position="top" @submit.prevent>
          <div class="public-auth-form-grid">
            <el-form-item label="学号 / 登录账号">
              <el-input v-model="registerForm.studentNo" />
            </el-form-item>
            <el-form-item label="昵称">
              <el-input v-model="registerForm.nickname" />
            </el-form-item>
          </div>
          <el-form-item label="手机号">
            <el-input v-model="registerForm.phone" />
          </el-form-item>
          <el-form-item label="邮箱">
            <el-input v-model="registerForm.email">
              <template #append>
                <el-button :loading="codeSending" @click="emit('send-email-code')">发送验证码</el-button>
              </template>
            </el-input>
          </el-form-item>
          <el-form-item label="邮箱验证码">
            <el-input v-model="registerForm.code" />
            <div class="form-tip code-tip">验证码有效时间为 5 分钟，请勿泄露。</div>
          </el-form-item>
          <el-form-item label="密码">
            <el-input
              v-model="registerForm.password"
              type="password"
              show-password
              @keyup.enter="emit('register')"
            />
          </el-form-item>
          <el-button type="primary" :loading="loading" @click="emit('register')">注册并登录</el-button>
        </el-form>
      </el-tab-pane>
    </el-tabs>

    <el-dialog v-model="resetDialogVisible" title="找回密码" width="min(460px, 92vw)" append-to-body>
      <el-form label-position="top" @submit.prevent>
        <el-form-item label="注册邮箱">
          <el-input v-model="resetPasswordForm.email" placeholder="请输入注册时绑定的邮箱">
            <template #append>
              <el-button :loading="resetCodeSending" @click="emit('send-reset-code')">获取验证码</el-button>
            </template>
          </el-input>
        </el-form-item>
        <el-form-item label="邮箱验证码">
          <el-input v-model="resetPasswordForm.code" maxlength="6" placeholder="请输入 6 位验证码" />
          <div class="form-tip code-tip">验证码有效时间为 5 分钟，请勿泄露。</div>
        </el-form-item>
        <el-form-item label="新密码">
          <el-input
            v-model="resetPasswordForm.newPassword"
            type="password"
            show-password
            placeholder="6-18 位字母与数字组合"
            @keyup.enter="emit('reset-password')"
          />
          <div class="form-tip">密码为 6-18 位字母与数字组合。</div>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="resetDialogVisible = false">取消</el-button>
        <el-button type="primary" :loading="resettingPassword" @click="emit('reset-password')">确认修改</el-button>
      </template>
    </el-dialog>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { Key, Lock, User } from '@element-plus/icons-vue'

type AuthTab = 'password' | 'register'
type LoginForm = { username: string; password: string }
type RegisterForm = { studentNo: string; nickname: string; phone: string; email: string; code: string; password: string }
type ResetPasswordForm = { email: string; code: string; newPassword: string }

const props = defineProps<{
  authTab: AuthTab
  loginForm: LoginForm
  registerForm: RegisterForm
  resetPasswordForm: ResetPasswordForm
  loading: boolean
  codeSending: boolean
  resetCodeSending: boolean
  resettingPassword: boolean
  resetPasswordVisible: boolean
}>()

const emit = defineEmits<{
  login: []
  register: []
  'send-email-code': []
  'send-reset-code': []
  'reset-password': []
  'update:authTab': [value: AuthTab]
  'update:resetPasswordVisible': [value: boolean]
}>()

const activeAuthTab = computed({
  get: () => props.authTab,
  set: value => emit('update:authTab', value),
})

const resetDialogVisible = computed({
  get: () => props.resetPasswordVisible,
  set: value => emit('update:resetPasswordVisible', value),
})
</script>
