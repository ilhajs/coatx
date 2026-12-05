<script lang="ts">
  import { button } from "coatx/button";

  const attrs = button({ variant: "outline" });
</script>

<button class={attrs.class} style={attrs.style}>hi</button>
