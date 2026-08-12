<script setup>
import LightCard from "@/components/LightCard.vue";
import {Clock, CollectionTag, EditPen} from "@element-plus/icons-vue";
import TopicEditor from "@/components/TopicEditor.vue";
import {ref} from "vue";
import {get} from "@/net/index.js"
import {useStore} from "@/store";
import axios from "axios";

const store = useStore();
const editor=ref(false)
const list=ref(null)
function updateList(){
  get('/api/forum/types',data=>store.forum.types=data)
}
updateList()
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
        <light-card v-for="item in list" class="topic-card">
          <div style="display:flex">
            <div>
              <el-avatar :size="30" :src="`${axios.defaults.baseURL}/images${item.avatar}`"/>
            </div>
            <div style="margin-left:7px">
              <div style="font-size:13px;font-weight:bold">{{item.username}}</div>
              <div style="font-size:12px;color:grey">
                <el-icon><Clock/></el-icon>
                <span>{{new Date(item.time).toLocaleString()}}</span>
              </div>
            </div>
          </div>
          <div style="margin-top:5px">
            <div class="topic-type"
                 :style="{
                    color:store.findTypeById(item.type)?.color+'EE',
                    'border-color':store.findTypeById(item.type)?.color+'77',
                    'background':store.findTypeById(item.type)?.color+'33'
                 }">
              {{store.findTypeById(item.type)?.name}}
            </div>
            <span style="font-weight: bold;margin-left:7px">{{item.title}}</span>
          </div>
          <div class="topic-content">{{item.text}}</div>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);grid-gap:10px">
            <el-image class="topic-image" v-for="img in item.images" :src="img" fit="cover"></el-image>
          </div>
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
    <topic-editor :show="editor" @success="editor=false;updateList()" @close="editor=false"/>
  </div>
</template>

<style lang="less" scoped>
.topic-card {
  padding:15px;
  transition:scale .3s;

  &:hover {
    scale:1.015;
    cursor:pointer;
  }

  .topic-content {
    font-size: 15px;
    color:grey;
    margin:5px 0;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 3;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .topic-type{
    display: inline-block;
    border:solid 0.5px grey;
    border-radius:3px;
    font-size:12px;
    padding: 0 5px;
    height:18px;
  }

  .topic-image{
    width:100%;
    height:100%;
    max-height:110px;
    border-radius:5px;
  }
}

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