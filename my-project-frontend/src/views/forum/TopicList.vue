<script setup>
import LightCard from "@/components/LightCard.vue";
import {CollectionTag, EditPen} from "@element-plus/icons-vue";
import TopicEditor from "@/components/TopicEditor.vue";
import {ref} from "vue";
import {get} from "@/net/index.js"

const editor=ref(false)
const list=ref(null)

get('/api/forum/list-topic?page=0&type=0',data=>list.value=data)
</script>

<template>
  <div style="display:flex;margin:20px auto;gap:20px;max-width:900px">
    <div style="flex:1">
      <light-card>
        <div class="create-topic" @click="editor=true">
          <el-icon><EditPen/></el-icon>点击发表主题...
        </div>
      </light-card>
      <light-card style="margin-top:10px;height:30px">

      </light-card>
      <div style="margin-top:10px;display:flex;flex-direction:column;gap:10px">
        <light-card style="height:150px" v-for="item in list">
          <div>{{item.title}}</div>
          <div>{{item.text}}</div>
        </light-card>
      </div>
    </div>
    <div style="width:280px">
      <div style="position:sticky;top:20px">
        <light-card>
          <div style="font-weight: bold">
            <el-icon><CollectionTag/></el-icon>
            论坛公告
          </div>
          <el-divider style="margin:10px 0" />
          <div style="font-size:14px;margin:10px;color:grey">
            采用Jwt方案的前后端分离，从零开始编写一个论坛系统，实现用户交流社区，并整合表白墙等实用功能，甚至可以直接在自己学校开论坛。
          </div>
        </light-card>
      </div>
    </div>
    <topic-editor :show="editor" @success="editor=false" @close="editor=false"/>
  </div>
</template>

<style lang="less" scoped>
.create-topic {
  background-color: #efefef;
  border-radius: 5px;
  height: 40px;
  font-size:14px;
  color: grey;
  line-height: 40px;
  padding: 0 10px;

  &:hover{
    cursor: pointer;
  }
}
.dark .create-topic {
  background-color: #232323;
}

</style>