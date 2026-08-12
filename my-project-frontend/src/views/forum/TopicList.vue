<script setup>
import LightCard from "@/components/LightCard.vue";
import {Clock, CollectionTag, EditPen} from "@element-plus/icons-vue";
import TopicEditor from "@/components/TopicEditor.vue";
import {reactive, ref, watch} from "vue";
import {get} from "@/net/index.js"
import {useStore} from "@/store";
import axios from "axios";
import ColorDot from "@/components/ColorDot.vue";
import router from "@/router";

const store = useStore();
const editor=ref(false)
const topics=reactive({
  list:[],
  type:0,
  page:0,
  end:false,
  top:[]
})

watch(()=>topics.type,()=> resetList(),{immediate:false})

get('/api/forum/types',data=> {
  const array=[]
  array.push({name:'全部',id:0,color:'linear-gradient(45deg,white,red,orange,gold,green,blue)'})
  data.forEach(d=>array.push(d))
  store.forum.types = array
})
get('/api/forum/top-topic',data=>topics.top=data)
function updateList(){
  if(topics.end) return
  get(`/api/forum/list-topic?page=${topics.page}&type=${topics.type}`, data=>{
    if(data){
      data.forEach(d=>topics.list.push(d))
      topics.page++
    }
    if(!data||data.length<10)
      topics.end=true
  })
}
function onTopicCreate(){
  editor.value=false
  resetList()
}
function resetList(){
  topics.page=0
  topics.list=[]
  topics.end=false
  updateList()
}
onTopicCreate()
</script>

<template>
  <div style="display:flex;margin:20px auto;gap:20px;max-width:900px">
    <div style="flex:1">
      <light-card>
        <div class="create-topic" @click="editor=true">
          <el-icon><EditPen/></el-icon>点击发表主题...
        </div>
      </light-card>
      <light-card style="margin-top:10px;display: flex;flex-direction: column;gap:10px">
        <div v-for="item in topics.top" class="top-topics">
          <el-tag type="info" size="small">置顶</el-tag>
          <div>{{item.title}}</div>
          <div>{{new Date(item.time).toLocaleDateString()}}</div>
        </div>
      </light-card>
      <light-card style="margin-top:10px;display:flex;gap:7px">
        <div :class="`type-select-card ${topics.type === item.id ? 'active' : ''}`"
             v-for="item in store.forum.types"
             @click="topics.type=item.id">
          <color-dot :color="item.color"/>
          <span style="margin-left:5px">{{item.name}}</span>
        </div>
      </light-card>
      <transition name="el-fade-in" mode="out-in">
        <div v-if="topics.list.length">
          <div style="margin-top:10px;display:flex;flex-direction:column;gap:10px"
               v-infinite-scroll="updateList">
            <light-card v-for="item in topics.list" class="topic-card"
                        @click="router.push('/index/topic-detail/'+item.id)">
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
      </transition>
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
    <topic-editor :show="editor" @success="onTopicCreate()" @close="editor=false"/>
  </div>
</template>

<style lang="less" scoped>
.top-topics {
  display: flex;

  div:first-of-type{
    font-size:14px;
    margin-left:10px;
    font-weight: bold;
    opacity:0.8;
    transition: color .3s;

    &:hover{
      color:grey;
    }
  }

  div:nth-of-type(2){
    flex:1;
    color:grey;
    font-size:13px;
    text-align:right;
  }

  &:hover{
    cursor:pointer;
  }
}

.type-select-card{
  background-color: #f5f5f5;
  padding: 2px 7px;
  font-size:14px;
  border-radius:3px;
  box-sizing:border-box;
  transition: background-color .3s;

  &.active{
    border:solid 1px #ead4c4;
  }

  &:hover{
    cursor: pointer;
    background-color: #dadada;
  }
}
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
.dark{
  .create-topic {
    background-color: #232323;
  }

  .type-select-card{
    background-color: #282828;

    &.active{
      border:solid 1px #64594b;
    }

    &:hover{
      background-color: #5e5e5e;
    }
  }
}


</style>