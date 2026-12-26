      <div class="flex items-center justify-between px-6 py-3 text-sm">
        <span data-testid="user-page-indicator">第 {{ page + 1 }} 页</span>
        <div class="space-x-2">
          <Button variant="outline" size="sm" :disabled="page === 0" @click="page--">
            上一页
          </Button>
          <Button
            variant="outline"
            size="sm"
            :disabled="(page + 1) * pageSize >= total"
            @click="page++"
          >
            下一页
          </Button>
        </div>
      </div>