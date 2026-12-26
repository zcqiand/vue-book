        <DropdownMenuItem
          v-for="m in memberships.filter((x) => x.status !== 'disabled')"
          :key="m.id"
          class="relative flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground cursor-pointer"
          @select="onSwitch(m.tenantId)"
        >