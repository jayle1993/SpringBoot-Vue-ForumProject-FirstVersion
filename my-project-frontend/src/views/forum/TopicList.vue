<script setup>
import LightCard from "@/components/LightCard.vue";
import {
  ArrowRightBold,
  CircleCheck,
  Clock,
  CollectionTag,
  EditPen,
  FolderOpened,
  Lock,
  Star
} from "@element-plus/icons-vue";
import TopicEditor from "@/components/TopicEditor.vue";
import {onMounted, reactive, ref, watch} from "vue";
import {useStore} from "@/store";
import ColorDot from "@/components/ColorDot.vue";
import router from "@/router";
import TopicTag from "@/components/TopicTag.vue";
import TopicCollectList from "@/components/TopicCollectList.vue";
import {apiForumTopicList, apiForumTopTopics} from "@/net/api/forum";

const store = useStore();
const editor=ref(false)
const topics=reactive({
  list:[],
  type:0,
  page:0,
  end:false,
  top:[]
})
const collects = ref(false)

watch(()=>topics.type,()=> resetList(),{immediate:false})

function updateList(){
  if(topics.end) return
  apiForumTopicList(topics.page,topics.type,data=>{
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

onMounted(()=>{
  apiForumTopTopics(data=>topics.top=data)
})
</script>

<template>
  <div style="display:flex;margin:20px auto;gap:20px;max-width:900px;padding:0 20px;">
    <div style="flex:1">
      <light-card>
        <div class="create-topic" @click="editor=true">
          <el-icon><EditPen/></el-icon>点击发表主题...
        </div>
      </light-card>
      <light-card style="margin-top:10px;display: flex;flex-direction: column;gap:10px">
        <div v-for="item in topics.top" class="top-topics" @click="router.push(`/index/topic-detail/${item.id}`)">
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
                  <el-avatar :size="30" :src="store.avatarUserUrl(item.avatar)"/>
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
                <el-tag size="small" effect="dark" type="warning" disable-transitions
                        style="margin-right:10px;" v-if="item.locked">
                  <el-icon>
                    <Lock/>
                  </el-icon>
                  已锁定
                </el-tag>
                <topic-tag :type="item.type"/>
                <span style="font-weight: bold;margin-left:7px">{{item.title}}</span>
              </div>
              <div class="topic-content">{{item.text}}</div>
              <div style="display:grid;grid-template-columns:repeat(3,1fr);grid-gap:10px">
                <el-image class="topic-image" v-for="img in item.images" :src="img" fit="cover"></el-image>
              </div>
              <div style="display:flex;gap:20px;font-size:13px;margin-top:10px;opacity: 0.8">
                <div>
                  <el-icon style="vertical-align: middle"><CircleCheck/></el-icon>{{item.like}}点赞
                </div>
                <div>
                  <el-icon style="vertical-align: middle"><Star/></el-icon>{{item.collect}}收藏
                </div>
              </div>
            </light-card>
          </div>
        </div>
      </transition>
    </div>
    <div style="width:280px">
      <div style="position:sticky;top:20px">
        <light-card class="collect-list-button" @click="collects=true">
          <span><el-icon><FolderOpened/></el-icon>查看我的收藏</span>
          <el-icon style="transform: translateY(3px)"><ArrowRightBold/></el-icon>
        </light-card>
        <light-card style="margin-top:10px">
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
    <topic-collect-list :show="collects" @close="collects=false"/>
  </div>
</template>

<style lang="less" scoped>
.collect-list-button{
  font-size: 14px;
  display: flex;
  justify-content: space-between;
  transition: .3s;

  &:hover{
    cursor: pointer;
    opacity: 0.6;
  }
}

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