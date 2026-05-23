<template>
  <div class="home">
    <!-- Topbar -->
    <header class="topbar">
      <div class="topbar-inner">
        <div class="topbar-left">
          <img class="topbar-logo" src="/logo.jpg" alt="鬼火论坛" />
          <span class="topbar-title">鬼火论坛</span>
          <nav class="topbar-nav">
            <router-link to="/" class="nav-link" :class="{ active: $route.path === '/' }">首页</router-link>
            <router-link to="/boasts" class="nav-link" :class="{ active: $route.path.startsWith('/boast') }">吹牛</router-link>
          </nav>
        </div>
        <div class="topbar-search">
          <svg class="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
            <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
          </svg>
          <input
            v-model="searchQuery"
            class="search-input"
            type="text"
            :placeholder="isSearching ? '按回车搜索...' : '搜索帖子...'"
            aria-label="搜索帖子"
            @keyup.enter="handleSearch"
          />
          <button v-if="isSearching" class="search-clear" @click="clearSearch" aria-label="清除搜索">×</button>
        </div>
        <div class="topbar-right" v-if="authStore.user">
          <button class="checkin-btn" :class="{ checked: authStore.user?.signCount > 0 }" :disabled="checkinLoading" @click="handleCheckin" aria-label="每日签到">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
              <polyline points="20 6 9 17 4 12"/>
            </svg>
            <span>{{ checkinLoading ? '...' : '签到' }}</span>
          </button>
          <router-link to="/messages" class="msg-link" title="消息中心" aria-label="消息中心">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
              <polyline points="22,6 12,13 2,6"/>
            </svg>
            <span v-if="unreadStats.total > 0" class="unread-dot">{{ unreadStats.total > 99 ? '99+' : unreadStats.total }}</span>
          </router-link>
          <div class="user-menu" ref="menuRef">
            <router-link :to="`/user/${authStore.user.id}`" class="user-card user-card-link">
              <div class="user-card-avatar">
                <img v-if="authStore.user.avatar" :src="authStore.user.avatar" :alt="authStore.user.nickname" />
                <span v-else>{{ authStore.user.nickname?.[0] || '' }}</span>
              </div>
              <div class="user-card-info">
                <span class="user-card-name">{{ authStore.user.nickname }}</span>
                <span class="user-card-badge" :class="authStore.user.role === 'ADMIN' ? 'badge-admin' : 'badge-user'">
                  {{ authStore.user.role === 'ADMIN' ? '管理员' : '用户' }}
                </span>
              </div>
            </router-link>
            <button class="user-menu-toggle" @click.stop="showMenu = !showMenu" aria-haspopup="true" :aria-expanded="showMenu" aria-label="打开菜单">
              <svg class="user-card-arrow" :class="{ open: showMenu }" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
                <polyline points="6 9 12 15 18 9"/>
              </svg>
            </button>
            <div class="dropdown" v-if="showMenu">
              <router-link v-if="authStore.user.role === 'ADMIN'" to="/admin/dashboard" class="dropdown-item admin-link">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
                  <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
                  <line x1="3" y1="9" x2="21" y2="9"/>
                  <line x1="9" y1="21" x2="9" y2="9"/>
                </svg>
                管理后台
              </router-link>
              <router-link :to="`/user/${authStore.user.id}`" class="dropdown-item">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
                </svg>
                个人主页
              </router-link>
              <router-link to="/favorites" class="dropdown-item">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
                  <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>
                </svg>
                我的收藏
              </router-link>
              <router-link to="/drafts" class="dropdown-item">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                  <polyline points="14 2 14 8 20 8"/>
                  <line x1="16" y1="13" x2="8" y2="13"/>
                  <line x1="16" y1="17" x2="8" y2="17"/>
                  <polyline points="10 9 9 9 8 9"/>
                </svg>
                草稿箱
              </router-link>
              <router-link to="/wallet" class="dropdown-item">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
                  <circle cx="12" cy="8" r="7"/>
                  <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/>
                </svg>
                我的钱包
              </router-link>
              <router-link to="/settings" class="dropdown-item">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="3"/>
                  <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06A1.65 1.65 0 0 0 4.67 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.67 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06A1.65 1.65 0 0 0 9 4.67a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06A1.65 1.65 0 0 0 19.33 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/>
                </svg>
                个人设置
              </router-link>
              <div class="dropdown-divider"></div>
              <button class="dropdown-item text-danger" @click="authStore.logout">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
                  <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>
                </svg>
                退出登录
              </button>
            </div>
          </div>
        </div>
        <div class="topbar-right" v-else>
          <router-link to="/login" class="topbar-login">登录</router-link>
        </div>
      </div>
    </header>

    <!-- Category Tabs -->
    <nav class="cats">
      <div class="cats-inner">
        <button
          v-for="cat in categories"
          :key="cat.id"
          class="cat-btn"
          :class="{ active: activeCat === cat.id }"
          @click="activeCat = cat.id"
        >
          <CatIcon :name="cat.icon" />
          {{ cat.name }}
        </button>
      </div>
    </nav>

    <!-- Main Content -->
    <div class="main-body">
      <div class="main-inner">
        <!-- Post List -->
        <div class="post-list-col">
          <!-- Pinned & Featured Notice -->
          <div class="section-notice" v-if="posts.some((p) => p.isTop)">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
              <path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/>
            </svg>
            <span>置顶帖</span>
          </div>

          <div
            v-for="post in displayPosts"
            :key="post.id"
            class="post-item"
            :class="{ pinned: post.isTop }"
          >
            <div class="post-link-wrap">
              <router-link :to="`/user/${post.author?.id}`" class="post-avatar" @click.stop>
                <Avatar
                  class="avatar-img"
                  :src="post.author?.avatar"
                  :alt="post.author?.nickname"
                  :fallback="post.author?.nickname?.[0] || '匿'"
                />
              </router-link>
              <div class="post-body">
                <div class="post-title-row">
                  <router-link :to="`/post/${post.id}`" class="post-title-link">
                    <span v-if="post.isTop" class="tag tag-pin">置顶</span>
                    <span v-if="post.isEssence" class="tag tag-featured">精</span>
                    {{ post.title }}
                  </router-link>
                </div>
                <div class="post-meta">
                  <router-link :to="`/user/${post.author?.id}`" class="meta-author" @click.stop>{{ post.author?.nickname || '匿名' }}</router-link>
                  <span class="meta-dot">·</span>
                  <span class="meta-cat">{{ post.categoryName || getCatName(post.categoryId) }}</span>
                  <span class="meta-dot">·</span>
                  <span class="meta-time">{{ post.createTime }}</span>
                </div>
              </div>
              <div class="post-stats">
                <span class="stat-replies" :class="{ hot: post.commentCount >= 100 }">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
                  </svg>
                  {{ post.commentCount || 0 }}
                </span>
                <span class="stat-views">
                  {{ post.viewCount >= 1000 ? (post.viewCount / 1000).toFixed(1) + 'k' : post.viewCount }}
                </span>
              </div>
            </div>
          </div>

          <!-- Loading -->
          <div class="loading-wrap" v-if="loading">
            <p class="loading-text">加载中...</p>
          </div>

          <!-- Empty State -->
          <div class="empty" v-else-if="!displayPosts.length">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
              <polyline points="14 2 14 8 20 8"/><line x1="9" y1="15" x2="15" y2="15"/>
            </svg>
            <p>{{ isSearching ? '没有找到相关帖子' : '该板块暂无帖子' }}</p>
            <p class="empty-sub">{{ isSearching ? '换个关键词试试吧' : '来做第一个发帖的人吧' }}</p>
          </div>

          <!-- Pagination -->
          <div class="pagination" v-if="totalPages > 1">
            <button class="page-btn" :disabled="page === 1" @click="page--">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
                <polyline points="15 18 9 12 15 6"/>
              </svg>
            </button>
            <button
              v-for="p in visiblePages"
              :key="p"
              class="page-btn"
              :class="{ active: p === page }"
              @click="page = p"
            >{{ p }}</button>
            <button class="page-btn" :disabled="page === totalPages" @click="page++">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
                <polyline points="9 18 15 12 9 6"/>
              </svg>
            </button>
          </div>
        </div>

        <!-- Sidebar -->
        <aside class="sidebar">
          <div class="side-card carousel-card" @mouseenter="stopCarousel" @mouseleave="startCarousel">
            <div class="carousel-track" :style="{ transform: `translateX(-${carouselIndex * 100}%)` }">
              <div class="carousel-slide" v-for="(ad, i) in ads" :key="i">
                <div class="ad-placeholder">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round">
                    <rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/>
                  </svg>
                  <p class="ad-title">{{ ad.title }}</p>
                  <p class="ad-desc">{{ ad.desc }}</p>
                </div>
              </div>
            </div>
            <div class="carousel-dots">
              <button
                v-for="(ad, i) in ads"
                :key="i"
                class="carousel-dot"
                :class="{ active: carouselIndex === i }"
                @click="carouselIndex = i"
              />
            </div>
          </div>

          <div class="side-card">
            <h3 class="side-title">热门帖子</h3>
            <ul class="hot-list">
              <li v-for="(p, i) in hotPosts" :key="p.id" class="hot-item">
                <span class="hot-rank" :class="'rank-' + (i + 1)">{{ i + 1 }}</span>
                <router-link :to="`/post/${p.id}`" class="hot-link">{{ p.title }}</router-link>
              </li>
            </ul>
          </div>
        </aside>
      </div>
    </div>

    <!-- FAB -->
    <router-link to="/post/create" class="fab" title="发帖">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
        <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
      </svg>
      <span>发帖</span>
    </router-link>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted, watch } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { getCategories } from '@/api/category'
import { getPosts, getEssencePosts, searchPosts } from '@/api/post'
import { doCheckin } from '@/api/checkin'
import { useSSE } from '@/composables/useSSE'
import CatIcon from '@/utils/icons'
import { toast } from '@/utils/toast'
import Avatar from '@/components/Avatar.vue'

const authStore = useAuthStore()
const { unreadStats, connect: sseConnect, disconnect: sseDisconnect } = useSSE()

const showMenu = ref(false)
const menuRef = ref(null)
const checkinLoading = ref(false)

function closeMenu(e) {
  if (menuRef.value && !menuRef.value.contains(e.target)) {
    showMenu.value = false
  }
}

const categories = ref([{ id: 0, name: '全部' }])
const activeCat = ref(0)
const page = ref(1)
const pageSize = 12
const total = ref(0)
const posts = ref([])
const hotPosts = ref([])
const loading = ref(false)
const searchQuery = ref('')
const isSearching = ref(false)

async function loadPosts() {
  loading.value = true
  try {
    const params = { page: page.value, size: pageSize }
    if (activeCat.value !== 0) {
      params.categoryId = activeCat.value
    }
    const res = await getPosts(params)
    const data = res.data.data
    posts.value = data.records || []
    total.value = data.total || 0
  } catch (e) {
    toast.error('加载帖子失败')
    posts.value = []
    total.value = 0
  } finally {
    loading.value = false
  }
}

async function loadHotPosts() {
  try {
    const res = await getEssencePosts({ page: 1, size: 8 })
    hotPosts.value = (res.data.data?.records || []).slice(0, 8)
  } catch (e) {
    console.warn('[GhostFire]', e)
    hotPosts.value = []
  }
}

async function doSearch(targetPage = 1) {
  const kw = searchQuery.value.trim()
  if (!kw) return
  isSearching.value = true
  loading.value = true
  try {
    const res = await searchPosts({ keyword: kw, page: targetPage, size: pageSize })
    const data = res.data.data
    posts.value = data.records || []
    total.value = data.total || 0
    page.value = targetPage
  } catch (e) {
    toast.error('搜索失败')
  } finally {
    loading.value = false
  }
}

async function handleSearch() {
  const kw = searchQuery.value.trim()
  if (!kw) {
    if (isSearching.value) {
      isSearching.value = false
      page.value = 1
      await loadPosts()
    }
    return
  }
  await doSearch(1)
}

function clearSearch() {
  searchQuery.value = ''
  isSearching.value = false
  page.value = 1
  loadPosts()
}

watch(activeCat, () => {
  page.value = 1
  if (!isSearching.value) loadPosts()
})

watch(page, (newPage, oldPage) => {
  if (newPage === oldPage) return
  if (isSearching.value) {
    doSearch(newPage)
  } else {
    loadPosts()
  }
})

const ads = [
  { title: '广告位招租', desc: '请联系管理员投放广告' },
  { title: '虚位以待', desc: '黄金广告位火热招商中' },
  { title: '合作共赢', desc: '期待与您携手共创辉煌' },
]
const carouselIndex = ref(0)
let carouselTimer = null

function startCarousel() {
  stopCarousel()
  carouselTimer = setInterval(() => {
    carouselIndex.value = (carouselIndex.value + 1) % ads.length
  }, 4000)
}
function stopCarousel() {
  clearInterval(carouselTimer)
}

async function handleCheckin() {
  if (checkinLoading.value) return
  checkinLoading.value = true
  try {
    await doCheckin()
    toast.success('签到成功')
    await authStore.fetchUser()
  } catch (e) {
    toast.error(e?.response?.data?.msg || '今日已签到')
  } finally {
    checkinLoading.value = false
  }
}

onMounted(async () => {
  startCarousel()
  document.addEventListener('click', closeMenu)
  try {
    const res = await getCategories()
    const list = (res.data.data || []).map((c) => ({ id: c.id, name: c.name, icon: c.icon }))
    categories.value = [{ id: 0, name: '全部' }, ...list]
  } catch (e) {
    console.warn('[GhostFire]', e)
    // keep default [{id:0, name:'全部'}]
  }
  loadPosts()
  loadHotPosts()
  sseConnect()
})

onUnmounted(() => {
  stopCarousel()
  sseDisconnect()
  document.removeEventListener('click', closeMenu)
})

const displayPosts = computed(() => posts.value)

const totalPages = computed(() => Math.ceil(total.value / pageSize) || 1)

const visiblePages = computed(() => {
  const pages = []
  const tot = totalPages.value
  const current = page.value
  let start = Math.max(1, current - 2)
  let end = Math.min(tot, current + 2)
  if (end - start < 4) {
    if (start === 1) end = Math.min(tot, start + 4)
    else if (end === tot) start = Math.max(1, end - 4)
  }
  for (let i = start; i <= end; i++) pages.push(i)
  return pages
})

function getCatName(id) {
  return categories.value.find((c) => c.id === id)?.name || ''
}
</script>

<style scoped>
/* ── Layout ── */
.home {
  min-height: 100vh;
  background: #F8FAFC;
}

/* ── Topbar ── */
.topbar {
  position: sticky;
  top: 0;
  z-index: 100;
  height: 56px;
  background: rgba(255,255,255,0.92);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid #E2E8F0;
}

.topbar-inner {
  max-width: 1200px;
  margin: 0 auto;
  height: 100%;
  display: flex;
  align-items: center;
  padding: 0 24px;
  gap: 16px;
}

.topbar-left {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-shrink: 0;
}

.topbar-logo {
  width: 32px;
  height: 32px;
  border-radius: 8px;
  object-fit: cover;
}

.topbar-title {
  font-weight: 700;
  font-size: 17px;
  color: #0F172A;
  letter-spacing: -0.2px;
}
.topbar-nav {
  display: flex; align-items: center; gap: 4px;
  margin-left: 12px;
}
.nav-link {
  padding: 5px 12px;
  font-size: 13px; font-weight: 500;
  color: #64748B; text-decoration: none;
  border-radius: 6px;
  transition: color 0.15s, background-color 0.15s;
}
.nav-link:hover { color: #2563EB; background: #F1F5F9; }
.nav-link.active { color: #2563EB; background: #EFF6FF; font-weight: 600; }

.topbar-search {
  flex: 1;
  max-width: 360px;
  position: relative;
  margin: 0 auto;
}

.search-icon {
  position: absolute;
  left: 12px;
  top: 50%;
  transform: translateY(-50%);
  width: 18px;
  height: 18px;
  color: #94A3B8;
}

.search-input {
  width: 100%;
  height: 36px;
  padding: 0 16px 0 38px;
  font-size: 13px;
  font-family: inherit;
  color: #0F172A;
  background: #F1F5F9;
  border: 1.5px solid transparent;
  border-radius: 8px;
  outline: none;
  transition: background 0.2s, border-color 0.2s;
}

.search-input:focus {
  background: #FFFFFF;
  border-color: #60A5FA;
}

.search-input::placeholder { color: #94A3B8; }

.search-clear {
  position: absolute;
  right: 10px;
  top: 50%;
  transform: translateY(-50%);
  width: 20px;
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
  color: #94A3B8;
  background: #E2E8F0;
  border: none;
  border-radius: 50%;
  cursor: pointer;
  transition: all 0.15s;
  line-height: 1;
  padding-bottom: 2px;
}
.search-clear:hover { background: #CBD5E1; color: #475569; }

.topbar-right {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-shrink: 0;
}

.topbar-logout {
  font-size: 12px;
  font-weight: 500;
  color: #64748B;
  background: none;
  border: 1px solid #E2E8F0;
  border-radius: 6px;
  padding: 4px 12px;
  cursor: pointer;
  transition: all 0.2s;
}
.topbar-logout:hover { color: #DC2626; border-color: #FECACA; background: #FEF2F2; }

.topbar-login {
  font-size: 13px;
  font-weight: 600;
  color: #2563EB;
  padding: 5px 16px;
  border: 1.5px solid #2563EB;
  border-radius: 7px;
  transition: all 0.2s;
}
.topbar-login:hover { background: #2563EB; color: #fff; }

/* ── Checkin & Message ── */
.checkin-btn {
  display: flex; align-items: center; gap: 4px;
  padding: 6px 12px; font-size: 12px; font-family: inherit; font-weight: 600;
  color: #059669; background: #ECFDF5; border: 1px solid #A7F3D0;
  border-radius: 20px; cursor: pointer; transition: all 0.15s;
}
.checkin-btn:hover { background: #D1FAE5; }
.checkin-btn.checked { color: #94A3B8; background: #F1F5F9; border-color: #E2E8F0; cursor: default; }
.checkin-btn:disabled { opacity: 0.6; cursor: not-allowed; }
.checkin-btn svg { width: 14px; height: 14px; }

.msg-link {
  position: relative;
  display: flex; align-items: center; justify-content: center;
  width: 36px; height: 36px;
  color: #64748B; text-decoration: none;
  border-radius: 8px; transition: background 0.15s;
}
.msg-link:hover { background: #F1F5F9; color: #2563EB; }
.msg-link svg { width: 20px; height: 20px; }
.unread-dot {
  position: absolute; top: 2px; right: 2px;
  min-width: 16px; height: 16px; padding: 0 4px;
  font-size: 10px; font-weight: 700; color: #fff;
  background: #DC2626; border-radius: 8px;
  display: flex; align-items: center; justify-content: center;
  box-sizing: border-box;
}

/* ── User Menu ── */
.user-menu {
  position: relative;
  display: flex;
  align-items: center;
}

.user-card {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 4px 4px 4px 4px;
  background: #F1F5F9;
  border: 1px solid #E2E8F0;
  border-radius: 24px;
  text-decoration: none;
  transition: background 0.15s, border-color 0.15s, box-shadow 0.15s;
}

.user-card:hover {
  background: #FFFFFF;
  border-color: #CBD5E1;
  box-shadow: 0 2px 8px rgba(0,0,0,0.06);
}

.user-menu-toggle {
  margin-left: 4px;
  width: 28px;
  height: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: none;
  border: none;
  cursor: pointer;
  color: #94A3B8;
  border-radius: 50%;
  transition: color 0.15s, background 0.15s;
  flex-shrink: 0;
}

.user-menu-toggle:hover {
  color: #475569;
  background: #F1F5F9;
}

.user-card-avatar {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  overflow: hidden;
  flex-shrink: 0;
  background: linear-gradient(135deg, #2563EB, #60A5FA);
  display: flex;
  align-items: center;
  justify-content: center;
}

.user-card-avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.user-card-avatar span {
  color: #fff;
  font-size: 13px;
  font-weight: 700;
}

.user-card-info {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 1px;
  padding-right: 8px;
}

.user-card-name {
  font-size: 13px;
  font-weight: 600;
  color: #1E293B;
  line-height: 1.2;
  max-width: 100px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.user-card-badge {
  font-size: 10px;
  font-weight: 600;
  padding: 1px 5px;
  border-radius: 3px;
  line-height: 1.2;
}

.badge-admin {
  color: #DC2626;
  background: rgba(220, 38, 38, 0.1);
}

.badge-user {
  color: #64748B;
  background: rgba(100, 116, 139, 0.1);
}

.user-card-arrow {
  width: 14px;
  height: 14px;
  transition: transform 0.2s;
}

.user-card-arrow.open {
  transform: rotate(180deg);
}

.dropdown {
  position: absolute;
  top: calc(100% + 8px);
  right: 0;
  min-width: 160px;
  background: #FFFFFF;
  border: 1px solid #E2E8F0;
  border-radius: 10px;
  box-shadow: 0 10px 30px rgba(0,0,0,0.08);
  padding: 6px;
  z-index: 200;
}
.dropdown-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 9px 12px;
  font-size: 13px;
  font-weight: 500;
  color: #475569;
  text-decoration: none;
  border-radius: 6px;
  transition: background-color 0.15s, color 0.15s;
  cursor: pointer;
  background: none;
  border: none;
  width: 100%;
  font-family: inherit;
}
.dropdown-item svg { width: 16px; height: 16px; }
.dropdown-item:hover { background: #F0F7FF; color: #2563EB; }
.dropdown-item.admin-link { color: #DC2626; }
.dropdown-item.admin-link:hover { background: #FEF2F2; }
.dropdown-item.text-danger { color: #64748B; }
.dropdown-item.text-danger:hover { background: #FEF2F2; color: #DC2626; }
.dropdown-divider {
  height: 1px;
  background: #F1F5F9;
  margin: 4px 0;
}

/* ── Category Tabs ── */
.cats {
  position: sticky;
  top: 56px;
  z-index: 99;
  background: #FFFFFF;
  border-bottom: 1px solid #E2E8F0;
}

.cats-inner {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  gap: 4px;
  padding: 0 20px;
  overflow-x: auto;
  scrollbar-width: none;
}
.cats-inner::-webkit-scrollbar { display: none; }

.cat-btn {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 12px 16px;
  font-size: 13px;
  font-weight: 500;
  font-family: inherit;
  color: #64748B;
  background: none;
  border: none;
  border-bottom: 2px solid transparent;
  cursor: pointer;
  white-space: nowrap;
  transition: color 0.2s, border-color 0.2s;
}

.cat-btn:hover { color: #2563EB; }

.cat-btn.active {
  color: #2563EB;
  border-bottom-color: #2563EB;
  font-weight: 600;
}

.cat-icon {
  width: 16px;
  height: 16px;
  flex-shrink: 0;
}

/* ── Main Body ── */
.main-body {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px 24px 48px;
}

.main-inner {
  display: flex;
  gap: 20px;
  align-items: flex-start;
}

.post-list-col {
  flex: 1;
  min-width: 0;
}

/* ── Section Notice ── */
.section-notice {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 14px;
  margin-bottom: 12px;
  font-size: 12px;
  font-weight: 600;
  color: #2563EB;
  background: rgba(37,99,235,0.06);
  border-radius: 8px;
}

.section-notice svg {
  width: 14px;
  height: 14px;
}

/* ── Post Card ── */
.post-card {
  background: #FFFFFF;
  border-radius: 12px;
  box-shadow: 0 1px 3px rgba(0,0,0,0.04);
  overflow: hidden;
  transition: box-shadow 0.2s;
}
.post-card:hover {
  box-shadow: 0 4px 12px rgba(0,0,0,0.06);
}

.post-item {
  background: #FFFFFF;
  transition: background 0.15s;
}

.post-item:first-of-type { border-radius: 12px 12px 0 0; }
.post-item:last-of-type { border-radius: 0 0 12px 12px; }
.post-item:only-of-type { border-radius: 12px; }

.post-item:hover { background: #F0F7FF; }

.post-item + .post-item { border-top: 1px solid #F1F5F9; }

.post-item.pinned { background: rgba(37,99,235,0.02); }

.post-link-wrap {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 14px 18px;
  color: inherit;
}

.post-avatar {
  flex-shrink: 0;
  width: 42px;
  height: 42px;
  border-radius: 50%;
  overflow: hidden;
  transition: transform 0.15s;
}

.post-avatar:hover {
  transform: scale(1.05);
}

.avatar-img { width: 100%; height: 100%; border-radius: 50%; object-fit: cover; font-size: 14px; }

.avatar-text {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  border-radius: 50%;
  background: linear-gradient(135deg, #DBEAFE, #93C5FD);
  color: #1E40AF;
  font-size: 14px;
  font-weight: 700;
  font-family: inherit;
}

.post-body {
  flex: 1;
  min-width: 0;
}

.post-title-row {
  margin-bottom: 5px;
}

.post-title-link {
  font-size: 14px;
  font-weight: 500;
  color: #0F172A;
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-decoration: none;
}

.post-item:hover .post-title-link { color: #2563EB; }

.meta-author {
  color: #94A3B8;
  text-decoration: none;
  font-weight: 500;
  transition: color 0.15s;
}

.meta-author:hover {
  color: #2563EB;
}

.tag {
  display: inline-block;
  font-size: 10px;
  font-weight: 700;
  padding: 1px 5px;
  border-radius: 3px;
  margin-right: 4px;
  vertical-align: middle;
}

.tag-pin { color: #2563EB; background: rgba(37,99,235,0.1); }
.tag-featured { color: #DC2626; background: rgba(220,38,38,0.08); }

.post-meta {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 12px;
  color: #94A3B8;
}

.meta-dot { font-size: 10px; color: #CBD5E1; }

.meta-cat {
  color: #2563EB;
  font-weight: 500;
}

.meta-coin {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  color: #D97706;
  font-weight: 600;
  font-size: 11px;
  margin-left: 4px;
}

.meta-coin svg {
  flex-shrink: 0;
}

.post-stats {
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 2px;
  font-size: 12px;
  color: #94A3B8;
  min-width: 60px;
}

.stat-replies {
  display: flex;
  align-items: center;
  gap: 3px;
  font-weight: 500;
  color: #64748B;
}

.stat-replies svg { width: 14px; height: 14px; }

.stat-replies.hot { color: #DC2626; }

.stat-views { font-size: 11px; }

/* ── Empty ── */
.empty {
  text-align: center;
  padding: 64px 24px;
  color: #94A3B8;
}

.empty svg {
  width: 48px;
  height: 48px;
  margin-bottom: 12px;
  opacity: 0.4;
}

.empty p { font-size: 14px; }

.empty-sub { font-size: 12px !important; margin-top: 4px; opacity: 0.7; }

.loading-wrap {
  text-align: center;
  padding: 64px 24px;
  color: #94A3B8;
}
.loading-text { font-size: 14px; }

/* ── Pagination ── */
.pagination {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  padding: 24px 0 0;
}

.page-btn {
  width: 34px;
  height: 34px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 13px;
  font-weight: 500;
  font-family: inherit;
  color: #475569;
  background: #FFFFFF;
  border: 1px solid #E2E8F0;
  border-radius: 7px;
  cursor: pointer;
  transition: border-color 0.15s, color 0.15s, background-color 0.15s, box-shadow 0.15s;
  box-shadow: 0 1px 3px rgba(0,0,0,0.04);
}

.page-btn svg { width: 16px; height: 16px; }

.page-btn:hover:not(:disabled) { border-color: #93C5FD; color: #2563EB; }

.page-btn.active {
  background: #2563EB;
  color: #fff;
  border-color: #2563EB;
  box-shadow: 0 2px 8px rgba(37,99,235,0.25);
}

.page-btn:disabled { opacity: 0.4; cursor: not-allowed; }

/* ── Sidebar ── */
.sidebar {
  width: 280px;
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  gap: 16px;
  position: sticky;
  top: 116px;
}

.side-card {
  background: #FFFFFF;
  border-radius: 12px;
  padding: 18px;
  box-shadow: 0 1px 3px rgba(0,0,0,0.04);
}

.side-title {
  font-size: 14px;
  font-weight: 700;
  color: #0F172A;
  margin-bottom: 14px;
}

.carousel-card {
  padding: 0;
  overflow: hidden;
}

.carousel-track {
  display: flex;
  transition: transform 0.5s ease;
}

.carousel-slide {
  flex: 0 0 100%;
  min-width: 0;
}

.ad-placeholder {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 180px;
  padding: 24px;
  text-align: center;
  background: linear-gradient(135deg, #EFF6FF 0%, #DBEAFE 50%, #F0F7FF 100%);
}

.ad-placeholder svg {
  width: 48px;
  height: 48px;
  color: #93C5FD;
  margin-bottom: 12px;
}

.ad-title {
  font-size: 15px;
  font-weight: 700;
  color: #1E40AF;
  margin-bottom: 4px;
}

.ad-desc {
  font-size: 12px;
  color: #64748B;
}

.carousel-dots {
  display: flex;
  justify-content: center;
  gap: 8px;
  padding: 12px 0;
}

.carousel-dot {
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: none;
  background: transparent;
  cursor: pointer;
  padding: 0;
}
.carousel-dot::after {
  content: '';
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #CBD5E1;
  transition: all 0.3s;
}
.carousel-dot.active::after {
  width: 20px;
  border-radius: 3px;
  background: #2563EB;
}

.hot-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.hot-item {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 7px 0;
  border-bottom: 1px solid #F1F5F9;
}

.hot-item:last-child { border-bottom: none; }

.hot-rank {
  width: 18px;
  height: 18px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 11px;
  font-weight: 700;
  border-radius: 4px;
  background: #F1F5F9;
  color: #94A3B8;
  flex-shrink: 0;
  margin-top: 2px;
}

.rank-1, .rank-2, .rank-3 {
  background: #2563EB;
  color: #fff;
}

.hot-link {
  font-size: 13px;
  line-height: 1.4;
  color: #475569;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  transition: color 0.15s;
}

.hot-link:hover { color: #2563EB; }

/* ── FAB ── */
.fab {
  position: fixed;
  bottom: 32px;
  right: 32px;
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 14px 22px;
  background: linear-gradient(135deg, #2563EB, #3B82F6);
  color: #fff;
  border: none;
  border-radius: 28px;
  font-size: 14px;
  font-weight: 600;
  font-family: inherit;
  text-decoration: none;
  cursor: pointer;
  box-shadow: 0 8px 24px rgba(37,99,235,0.35);
  transition: transform 0.2s, box-shadow 0.2s;
  z-index: 50;
}

.fab svg {
  width: 20px;
  height: 20px;
}

.fab:hover {
  transform: translateY(-2px);
  box-shadow: 0 12px 32px rgba(37,99,235,0.45);
}

/* ── Responsive ── */
@media (max-width: 860px) {
  .sidebar { display: none; }

  .topbar-search { display: none; }

  .user-card-info { display: none; }

  .main-inner { display: block; }

  .fab {
    bottom: 20px;
    right: 20px;
    padding: 12px 18px;
    font-size: 13px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .carousel-track {
    transition: none;
  }
}
</style>
