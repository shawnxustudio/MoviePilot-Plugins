import { _ as _export_sfc, b as __mf_2, c as __mf_7, d as __mf_19, e as __mf_15, t as __mf_14, f as __mf_18, g as __mf_16, h as __mf_10, j as __mf_13, m as __mf_20, i as __mf_11, n as __mf_8, k as __mf_12, l as __mf_9, o as __mf_5, q as __mf_6, r as __mf_17, p as __mf_4, u as __mf_0 } from './_plugin-vue_export-helper-LVYZPD0I.js';

const _hoisted_1 = { class: "subtr-page" };
const _hoisted_2 = { class: "head-row" };
const _hoisted_3 = {
  key: 0,
  class: "task-strip mb-3"
};
const _hoisted_4 = { class: "task-head" };
const _hoisted_5 = { class: "task-title" };
const _hoisted_6 = { class: "stage-row" };
const _hoisted_7 = { class: "task-meta" };
const _hoisted_8 = { class: "task-file" };
const _hoisted_9 = { key: 0 };
const _hoisted_10 = { key: 1 };
const _hoisted_11 = { key: 2 };
const _hoisted_12 = { key: 3 };
const _hoisted_13 = {
  key: 0,
  class: "queue-list mt-2"
};
const _hoisted_14 = { class: "queue-index" };
const _hoisted_15 = { class: "queue-title" };
const _hoisted_16 = {
  key: 0,
  class: "queue-sub"
};
const _hoisted_17 = {
  key: 1,
  class: "task-strip mb-3"
};
const _hoisted_18 = { class: "task-head" };
const _hoisted_19 = { class: "task-title" };
const _hoisted_20 = { class: "queue-list mt-2" };
const _hoisted_21 = { class: "queue-index" };
const _hoisted_22 = { class: "queue-title" };
const _hoisted_23 = {
  key: 0,
  class: "queue-sub"
};
const _hoisted_24 = { class: "toolbar" };
const _hoisted_25 = { class: "section-line" };
const _hoisted_26 = { class: "section-title" };
const _hoisted_27 = { class: "section-count" };
const _hoisted_28 = {
  key: 4,
  class: "skeleton-grid"
};
const _hoisted_29 = {
  key: 5,
  class: "result-grid"
};
const _hoisted_30 = { class: "poster-wrap" };
const _hoisted_31 = {
  key: 1,
  class: "poster-fallback"
};
const _hoisted_32 = {
  key: 2,
  class: "type-badge"
};
const _hoisted_33 = { class: "card-body" };
const _hoisted_34 = ["title"];
const _hoisted_35 = { class: "meta-line" };
const _hoisted_36 = { key: 0 };
const _hoisted_37 = { key: 1 };
const _hoisted_38 = {
  key: 0,
  class: "version-chips"
};
const _hoisted_39 = { class: "chip-line" };
const _hoisted_40 = { class: "card-actions" };
const _hoisted_41 = {
  key: 6,
  class: "empty-tip"
};
const _hoisted_42 = {
  key: 2,
  class: "d-flex justify-center pa-6"
};
const _hoisted_43 = {
  key: 3,
  class: "version-block"
};
const _hoisted_44 = { class: "version-title" };
const _hoisted_45 = { class: "version-label" };
const _hoisted_46 = {
  key: 0,
  class: "version-size"
};
const _hoisted_47 = {
  key: 5,
  class: "force-row"
};
const _hoisted_48 = { class: "track-label" };
const _hoisted_49 = {
  key: 0,
  class: "track-title"
};
const _hoisted_50 = {
  key: 0,
  class: "text-caption opacity-70"
};
const _hoisted_51 = { class: "started-head" };
const _hoisted_52 = { class: "eta-line" };
const _hoisted_53 = {
  key: 0,
  class: "queue-hint"
};
const _hoisted_54 = {
  key: 1,
  class: "live-box"
};
const _hoisted_55 = { class: "live-row live-stage" };
const _hoisted_56 = { class: "stage-text" };
const _hoisted_57 = { class: "live-row" };
const _hoisted_58 = { class: "live-file" };
const _hoisted_59 = { key: 0 };
const _hoisted_60 = { class: "live-row" };
const _hoisted_61 = { key: 0 };
const _hoisted_62 = { key: 1 };
const _hoisted_63 = { key: 2 };
const _hoisted_64 = { class: "history-title" };
const _hoisted_65 = { class: "history-meta" };
const _hoisted_66 = { class: "history-time" };
const _hoisted_67 = {
  key: 0,
  class: "empty-tip"
};


const _sfc_main = {
  __name: 'Page',
  props: {
  model: { type: Object, default: () => ({}) },
  api: { type: Object, default: () => ({}) },
  pluginId: { type: String, default: '' },
  // 宿主允许页面切到配置页时传 true，保持与官方插件一致的行为
  show_switch: { type: Boolean, default: true },
},
  emits: ['action', 'switch', 'close'],
  setup(__props, { emit: __emit }) {

const props = __props;

const emit = __emit;

const q = __mf_2('');
const type = __mf_2('all');
const typeOptions = [
  { title: '全部', value: 'all' },
  { title: '电影', value: 'Movie' },
  { title: '剧集', value: 'Series' },
];

const items = __mf_2([]);
const searching = __mf_2(false);
const searched = __mf_2(false);
const error = __mf_2('');

const current = __mf_2(null);
const queue = __mf_2([]);
const history = __mf_2([]);
const lastResult = __mf_2(null);
const showHistory = __mf_2(false);

const startedDialog = __mf_2(false);
const startedInfo = __mf_2(null);

const probeDialog = __mf_2(false);
const probeItem = __mf_2(null);
const probeStreams = __mf_2([]);
const probeVideo = __mf_2('');
const probeMessage = __mf_2('');
const probeError = __mf_2('');
const probeLoading = __mf_2(false);
const selectedTrack = __mf_2(-1);
const probeExisting = __mf_2(0);
const probeVersions = __mf_2([]);
const selectedPaths = __mf_2([]);
const probePath = __mf_2('');
const probeFiles = __mf_2(1);
const forceRetranslate = __mf_2(true);
const starting = __mf_2(false);

let timer = null;
let hadTask = false;

const stageList = [
  { key: 'extract', label: '提取字幕' },
  { key: 'translate', label: '翻译字幕' },
  { key: 'write', label: '写入字幕' },
  { key: 'refresh', label: '刷新媒体库' },
];

const stageIndex = __mf_7(() => {
  const stage = current.value?.stage || '';
  if (stage === 'refresh' || stage === 'done') return 3
  if (stage === 'write') return 2
  if (stage === 'translate') return 1
  if (stage === 'extract') return 0
  return -1
});

const stageText = __mf_7(() => {
  const stage = current.value?.stage || '';
  const label = {
    queued: '排队中',
    prepare: '准备文件',
    probe: '探测字幕轨',
    extract: '正在提取字幕',
    translate: '正在翻译字幕',
    write: '正在写入字幕',
    refresh: '正在刷新媒体库',
    done: '已完成',
  }[stage];
  return label || '准备中…'
});

const runningThis = __mf_7(() => {
  const info = startedInfo.value;
  const task = current.value;
  return !!(info && task && info.task_id && task.id === info.task_id)
});

const finishClock = __mf_7(() => {
  const info = startedInfo.value;
  if (!info || !info.eta_high) return ''
  const at = new Date(Date.now() + info.eta_high * 60 * 1000);
  return `${String(at.getHours()).padStart(2, '0')}:${String(at.getMinutes()).padStart(2, '0')}`
});

const progress = __mf_7(() => {
  const task = current.value;
  if (!task) return 0
  if (task.lines_total) return Math.round(((task.lines_done || 0) / task.lines_total) * 100)
  if (task.total) return Math.round(((task.done || 0) / task.total) * 100)
  return 0
});

const selectedExisting = __mf_7(() => {
  if (probeVersions.value.length > 1) {
    return probeVersions.value.filter(v => selectedPaths.value.includes(v.path) && (v.has_cn || v.existing)).length
  }
  return probeExisting.value
});

function versionBadge(item) {
  const versions = item.versions || [];
  if (versions.length > 1) {
    const done = versions.filter(v => v.has_cn || v.existing).length;
    return done ? `${done}/${versions.length} 版本已有中文` : `${versions.length} 个版本待翻`
  }
  return item.has_cn ? '已有中文' : '需翻译'
}

function fmtSize(bytes) {
  const size = Number(bytes) || 0;
  if (!size) return ''
  return `${(size / 1024 / 1024 / 1024).toFixed(1)} GB`
}

function fmt(seconds) {
  const value = Number(seconds) || 0;
  if (value < 60) return `${value} 秒`
  const m = Math.floor(value / 60);
  const s = value % 60;
  if (m < 60) return `${m} 分 ${s} 秒`
  return `${Math.floor(m / 60)} 小时 ${m % 60} 分`
}

function stateText(state) {
  return { done: '完成', failed: '失败', stopped: '已停止', interrupted: '已中断', running: '进行中' }[state] || state || ''
}

function stateColor(state) {
  return { done: 'success', failed: 'error', stopped: 'warning', interrupted: 'grey', running: 'primary' }[state] || 'grey'
}

function resultText(task) {
  if (!task) return ''
  const parts = [`成功 ${task.ok || 0}`];
  if (task.skip) parts.push(`跳过 ${task.skip}`);
  if (task.fail) parts.push(`失败 ${task.fail}`);
  let text = `${task.title || ''} · ${parts.join('，')}`;
  if (task.started && task.finished) {
    Math.max(0, Math.round((task.finished_ts || 0) - (task.finished_ts || 0)));
  }
  if (task.message && task.state !== 'done') text += ` · ${task.message}`;
  if (task.fail && task.results) {
    const failure = task.results.find(r => r.status === 'fail');
    if (failure) text += ` · ${failure.name}: ${failure.message}`;
  }
  return text
}

function unwrap(res) {
  if (!res) return {}
  if (res.data && typeof res.data === 'object' && res.success === undefined) return res.data
  return res
}

function openSettings() {
  emit('switch');
}

async function search() {
  searching.value = true;
  error.value = '';
  try {
    const params = { q: q.value || '', type: type.value === 'all' ? '' : type.value };
    const body = unwrap(await props.api.get('plugin/SubtitleTranslator/search', { params }));
    if (body.success === false) {
      error.value = body.message || '搜索失败';
      items.value = [];
    } else {
      items.value = body.items || [];
    }
  } catch (err) {
    error.value = err?.message || '搜索失败';
    items.value = [];
  } finally {
    searching.value = false;
    searched.value = true;
  }
}

function onClear() {
  q.value = '';
  search();
}

async function openProbe(item) {
  probeItem.value = item;
  probeStreams.value = [];
  probeVideo.value = item.path || '';
  probeMessage.value = '';
  probeError.value = '';
  selectedTrack.value = -1;
  probeExisting.value = 0;
  probeFiles.value = 1;
  probeVersions.value = item.versions || [];
  const pending = probeVersions.value.filter(v => !v.has_cn && !v.existing);
  selectedPaths.value = (pending.length ? pending : probeVersions.value).map(v => v.path);
  probePath.value = selectedPaths.value[0] || item.path || '';
  forceRetranslate.value = true;
  probeDialog.value = true;
  probeLoading.value = true;
  try {
    const body = unwrap(await props.api.get('plugin/SubtitleTranslator/probe', {
      params: { id: item.id, path: probePath.value, paths: selectedPaths.value },
    }));
    if (body.success === false) {
      probeError.value = body.message || '探测失败';
    } else {
      probeStreams.value = body.streams || [];
      probeVideo.value = body.video || item.path || '';
      probeMessage.value = body.message || '';
      probeExisting.value = body.existing || 0;
      probeFiles.value = body.files || 1;
      forceRetranslate.value = true;
    }
  } catch (err) {
    probeError.value = err?.message || '探测失败';
  } finally {
    probeLoading.value = false;
  }
}

__mf_19(selectedPaths, async (paths) => {
  const next = paths[0] || '';
  if (!probeDialog.value || !next || next === probePath.value) return
  probePath.value = next;
  probeLoading.value = true;
  probeError.value = '';
  try {
    const body = unwrap(await props.api.get('plugin/SubtitleTranslator/probe', {
      params: { id: probeItem.value?.id, path: next, paths },
    }));
    if (body.success !== false) {
      probeStreams.value = body.streams || [];
      probeVideo.value = body.video || next;
      probeMessage.value = body.message || '';
      probeExisting.value = body.existing || 0;
      probeFiles.value = body.files || 1;
      selectedTrack.value = -1;
    }
  } catch (err) {
    probeError.value = err?.message || '探测失败';
  } finally {
    probeLoading.value = false;
  }
});

async function confirmTranslate() {
  const item = probeItem.value;
  if (!item) return
  starting.value = true;
  probeError.value = '';
  try {
    const chosen = probeVersions.value.length > 1 ? selectedPaths.value.slice() : [];
    if (probeVersions.value.length > 1 && !chosen.length) {
      probeError.value = '请至少选择一个版本';
      return
    }
    const payload = {
      id: item.id,
      path: chosen.length ? chosen[0] : item.path,
      title: item.title,
      force: forceRetranslate.value || probeExisting.value === 0,
    };
    if (chosen.length) payload.paths = chosen;
    if (selectedTrack.value >= 0) payload.stream_index = selectedTrack.value;
    const body = unwrap(await props.api.post('plugin/SubtitleTranslator/translate', payload));
    if (body.success === false) {
      probeError.value = body.message || '启动失败';
      return
    }
    probeDialog.value = false;
    lastResult.value = null;
    startedInfo.value = {
      title: item.title,
      task_id: body.task_id,
      position: body.position || 1,
      files: body.files || 1,
      eta_low: body.eta_low || 3,
      eta_high: body.eta_high || 6,
    };
    startedDialog.value = true;
    await fetchStatus();
  } catch (err) {
    probeError.value = err?.message || '启动失败';
  } finally {
    starting.value = false;
  }
}

async function stop() {
  try {
    await props.api.post('plugin/SubtitleTranslator/stop', {});
    await fetchStatus();
  } catch (err) {
    error.value = err?.message || '停止失败';
  }
}

async function fetchStatus() {
  try {
    const body = unwrap(await props.api.get('plugin/SubtitleTranslator/status'));
    const cur = body.current || null;
    current.value = cur;
    queue.value = body.queue || [];
    history.value = body.history || [];

    const running = !!cur && (cur.state === 'running' || cur.state === 'queued');
    if (running) {
      hadTask = true;
      ensurePolling();
    } else if (hadTask) {
      // 任务刚结束：刷新列表让徽章变成「已有中文」，并把结果留在页面上
      hadTask = false;
      stopPolling();
      lastResult.value = (body.history || [])[0] || null;
      search();
    }
  } catch (err) {
    // 轮询失败不打扰用户
  }
}

function ensurePolling() {
  if (timer) return
  timer = setInterval(fetchStatus, 3000);
}

function stopPolling() {
  if (timer) {
    clearInterval(timer);
    timer = null;
  }
}

__mf_15(async () => {
  search();
  await fetchStatus();
  // 页面刚打开时，如果十分钟内刚跑完一次任务，也把结果亮出来
  if (!current.value && !lastResult.value && history.value.length) {
    const latest = history.value[0];
    const ago = Date.now() / 1000 - (latest.finished_ts || 0);
    if (ago >= 0 && ago < 600) lastResult.value = latest;
  }
});

__mf_14(stopPolling);

return (_ctx, _cache) => {
  const _component_v_btn = __mf_18("v-btn");
  const _component_v_card_item = __mf_18("v-card-item");
  const _component_v_progress_circular = __mf_18("v-progress-circular");
  const _component_v_chip = __mf_18("v-chip");
  const _component_v_spacer = __mf_18("v-spacer");
  const _component_v_progress_linear = __mf_18("v-progress-linear");
  const _component_v_icon = __mf_18("v-icon");
  const _component_v_alert = __mf_18("v-alert");
  const _component_v_text_field = __mf_18("v-text-field");
  const _component_v_select = __mf_18("v-select");
  const _component_v_skeleton_loader = __mf_18("v-skeleton-loader");
  const _component_v_img = __mf_18("v-img");
  const _component_v_card_text = __mf_18("v-card-text");
  const _component_v_card = __mf_18("v-card");
  const _component_v_card_title = __mf_18("v-card-title");
  const _component_v_card_subtitle = __mf_18("v-card-subtitle");
  const _component_v_checkbox = __mf_18("v-checkbox");
  const _component_v_switch = __mf_18("v-switch");
  const _component_v_radio = __mf_18("v-radio");
  const _component_v_radio_group = __mf_18("v-radio-group");
  const _component_v_card_actions = __mf_18("v-card-actions");
  const _component_v_dialog = __mf_18("v-dialog");

  return (__mf_16(), __mf_10("div", _hoisted_1, [
    __mf_13(_component_v_card, {
      variant: "flat",
      class: "page-card"
    }, {
      default: __mf_20(() => [
        __mf_13(_component_v_card_item, { class: "pb-2" }, {
          default: __mf_20(() => [
            __mf_11("div", _hoisted_2, [
              _cache[14] || (_cache[14] = __mf_11("div", null, [
                __mf_11("div", { class: "head-title" }, "字幕机翻"),
                __mf_11("div", { class: "head-sub" }, "搜索媒体库影视，把内嵌字幕翻成中文并写回同目录")
              ], -1)),
              (__props.show_switch)
                ? (__mf_16(), __mf_8(_component_v_btn, {
                    key: 0,
                    variant: "tonal",
                    size: "small",
                    "prepend-icon": "mdi-cog-outline",
                    onClick: openSettings
                  }, {
                    default: __mf_20(() => [...(_cache[13] || (_cache[13] = [
                      __mf_12(" 设置 ", -1)
                    ]))]),
                    _: 1
                  }))
                : __mf_9("", true)
            ])
          ]),
          _: 1
        }),
        __mf_13(_component_v_card_text, { class: "pt-2" }, {
          default: __mf_20(() => [
            (current.value)
              ? (__mf_16(), __mf_10("div", _hoisted_3, [
                  __mf_11("div", _hoisted_4, [
                    __mf_13(_component_v_progress_circular, {
                      indeterminate: "",
                      size: "16",
                      width: "2",
                      color: "primary"
                    }),
                    __mf_11("span", _hoisted_5, __mf_5(current.value.title), 1),
                    (queue.value.length)
                      ? (__mf_16(), __mf_8(_component_v_chip, {
                          key: 0,
                          size: "x-small",
                          variant: "tonal"
                        }, {
                          default: __mf_20(() => [
                            __mf_12("队列 " + __mf_5(queue.value.length), 1)
                          ]),
                          _: 1
                        }))
                      : __mf_9("", true),
                    __mf_13(_component_v_spacer),
                    __mf_13(_component_v_btn, {
                      size: "x-small",
                      variant: "text",
                      color: "error",
                      onClick: stop
                    }, {
                      default: __mf_20(() => [...(_cache[15] || (_cache[15] = [
                        __mf_12("停止", -1)
                      ]))]),
                      _: 1
                    })
                  ]),
                  __mf_13(_component_v_progress_linear, {
                    "model-value": progress.value,
                    height: "5",
                    rounded: "",
                    class: "my-2"
                  }, null, 8, ["model-value"]),
                  __mf_11("div", _hoisted_6, [
                    (__mf_16(), __mf_10(__mf_6, null, __mf_17(stageList, (stageItem, index) => {
                      return __mf_11("span", {
                        key: stageItem.key,
                        class: __mf_4(["stage-chip", {
                'stage-done': stageIndex.value > index,
                'stage-active': stageIndex.value === index,
              }])
                      }, __mf_5(stageItem.label), 3)
                    }), 64))
                  ]),
                  __mf_11("div", _hoisted_7, [
                    __mf_11("span", _hoisted_8, __mf_5(current.value.current || stageText.value), 1),
                    (current.value.lines_total)
                      ? (__mf_16(), __mf_10("span", _hoisted_9, "第 " + __mf_5(current.value.lines_done) + "/" + __mf_5(current.value.lines_total) + " 行", 1))
                      : __mf_9("", true),
                    (current.value.total > 1)
                      ? (__mf_16(), __mf_10("span", _hoisted_10, "第 " + __mf_5(current.value.done) + "/" + __mf_5(current.value.total) + " 集", 1))
                      : __mf_9("", true),
                    (current.value.elapsed !== undefined)
                      ? (__mf_16(), __mf_10("span", _hoisted_11, "已用 " + __mf_5(fmt(current.value.elapsed)), 1))
                      : __mf_9("", true),
                    (current.value.eta)
                      ? (__mf_16(), __mf_10("span", _hoisted_12, "预计剩余 " + __mf_5(fmt(current.value.eta)), 1))
                      : __mf_9("", true)
                  ]),
                  (queue.value.length)
                    ? (__mf_16(), __mf_10("div", _hoisted_13, [
                        (__mf_16(true), __mf_10(__mf_6, null, __mf_17(queue.value, (task, index) => {
                          return (__mf_16(), __mf_10("div", {
                            key: task.id || index,
                            class: "queue-item"
                          }, [
                            __mf_11("span", _hoisted_14, __mf_5(index + 1), 1),
                            __mf_11("span", _hoisted_15, __mf_5(task.title), 1),
                            (task.versions > 1)
                              ? (__mf_16(), __mf_10("span", _hoisted_16, __mf_5(task.versions) + " 个版本", 1))
                              : __mf_9("", true)
                          ]))
                        }), 128))
                      ]))
                    : __mf_9("", true)
                ]))
              : __mf_9("", true),
            (!current.value && queue.value.length)
              ? (__mf_16(), __mf_10("div", _hoisted_17, [
                  __mf_11("div", _hoisted_18, [
                    __mf_13(_component_v_icon, {
                      icon: "mdi-timer-sand",
                      size: "16",
                      color: "warning"
                    }),
                    __mf_11("span", _hoisted_19, "队列中 " + __mf_5(queue.value.length) + " 个任务，等待开始", 1),
                    __mf_13(_component_v_spacer),
                    __mf_13(_component_v_btn, {
                      size: "x-small",
                      variant: "text",
                      color: "error",
                      onClick: stop
                    }, {
                      default: __mf_20(() => [...(_cache[16] || (_cache[16] = [
                        __mf_12("停止", -1)
                      ]))]),
                      _: 1
                    })
                  ]),
                  __mf_13(_component_v_alert, {
                    type: "info",
                    variant: "tonal",
                    density: "compact",
                    class: "mt-2"
                  }, {
                    default: __mf_20(() => [...(_cache[17] || (_cache[17] = [
                      __mf_12(" 工作线程没有在跑（通常是插件重载导致），点「开始」后会自动恢复；若一直不动，可在这里停止后重新加入。 ", -1)
                    ]))]),
                    _: 1
                  }),
                  __mf_11("div", _hoisted_20, [
                    (__mf_16(true), __mf_10(__mf_6, null, __mf_17(queue.value, (task, index) => {
                      return (__mf_16(), __mf_10("div", {
                        key: task.id || index,
                        class: "queue-item"
                      }, [
                        __mf_11("span", _hoisted_21, __mf_5(index + 1), 1),
                        __mf_11("span", _hoisted_22, __mf_5(task.title), 1),
                        (task.versions > 1)
                          ? (__mf_16(), __mf_10("span", _hoisted_23, __mf_5(task.versions) + " 个版本", 1))
                          : __mf_9("", true)
                      ]))
                    }), 128))
                  ])
                ]))
              : __mf_9("", true),
            (!current.value && lastResult.value)
              ? (__mf_16(), __mf_8(_component_v_alert, {
                  key: 2,
                  type: lastResult.value.state === 'done' ? 'success' : (lastResult.value.state === 'stopped' ? 'warning' : 'error'),
                  variant: "tonal",
                  density: "compact",
                  class: "mb-3",
                  closable: "",
                  "onClick:close": _cache[0] || (_cache[0] = $event => (lastResult.value = null))
                }, {
                  default: __mf_20(() => [
                    __mf_12(__mf_5(resultText(lastResult.value)), 1)
                  ]),
                  _: 1
                }, 8, ["type"]))
              : __mf_9("", true),
            (error.value)
              ? (__mf_16(), __mf_8(_component_v_alert, {
                  key: 3,
                  type: "error",
                  variant: "tonal",
                  density: "compact",
                  class: "mb-3"
                }, {
                  default: __mf_20(() => [
                    __mf_12(__mf_5(error.value), 1)
                  ]),
                  _: 1
                }))
              : __mf_9("", true),
            __mf_11("div", _hoisted_24, [
              __mf_13(_component_v_text_field, {
                modelValue: q.value,
                "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((q).value = $event)),
                placeholder: "搜索片名，留空看最新入库",
                "prepend-inner-icon": "mdi-magnify",
                density: "comfortable",
                variant: "solo-filled",
                flat: "",
                "hide-details": "",
                clearable: "",
                class: "search-field",
                onKeyup: __mf_0(search, ["enter"]),
                "onClick:clear": onClear
              }, null, 8, ["modelValue"]),
              __mf_13(_component_v_select, {
                modelValue: type.value,
                "onUpdate:modelValue": [
                  _cache[2] || (_cache[2] = $event => ((type).value = $event)),
                  search
                ],
                items: typeOptions,
                density: "comfortable",
                variant: "solo-filled",
                flat: "",
                "hide-details": "",
                class: "type-field"
              }, null, 8, ["modelValue"]),
              __mf_13(_component_v_btn, {
                color: "primary",
                height: "44",
                loading: searching.value,
                onClick: search
              }, {
                default: __mf_20(() => [...(_cache[18] || (_cache[18] = [
                  __mf_12("搜索", -1)
                ]))]),
                _: 1
              }, 8, ["loading"])
            ]),
            __mf_11("div", _hoisted_25, [
              __mf_11("span", _hoisted_26, __mf_5(q.value ? '搜索结果' : '最新入库'), 1),
              __mf_11("span", _hoisted_27, "共 " + __mf_5(items.value.length) + " 部", 1),
              __mf_13(_component_v_spacer),
              (history.value.length)
                ? (__mf_16(), __mf_8(_component_v_btn, {
                    key: 0,
                    size: "x-small",
                    variant: "text",
                    "append-icon": "mdi-history",
                    onClick: _cache[3] || (_cache[3] = $event => (showHistory.value = true))
                  }, {
                    default: __mf_20(() => [...(_cache[19] || (_cache[19] = [
                      __mf_12(" 最近任务 ", -1)
                    ]))]),
                    _: 1
                  }))
                : __mf_9("", true)
            ]),
            (searching.value && !items.value.length)
              ? (__mf_16(), __mf_10("div", _hoisted_28, [
                  (__mf_16(), __mf_10(__mf_6, null, __mf_17(6, (n) => {
                    return __mf_13(_component_v_skeleton_loader, {
                      key: n,
                      type: "image, article"
                    })
                  }), 64))
                ]))
              : (__mf_16(), __mf_10("div", _hoisted_29, [
                  (__mf_16(true), __mf_10(__mf_6, null, __mf_17(items.value, (item) => {
                    return (__mf_16(), __mf_10("div", {
                      key: item.id,
                      class: "card"
                    }, [
                      __mf_11("div", _hoisted_30, [
                        (item.poster)
                          ? (__mf_16(), __mf_8(_component_v_img, {
                              key: 0,
                              src: item.poster,
                              cover: "",
                              class: "poster",
                              onError: $event => (item.poster = '')
                            }, {
                              placeholder: __mf_20(() => [...(_cache[20] || (_cache[20] = [
                                __mf_11("div", { class: "poster-loading" }, null, -1)
                              ]))]),
                              _: 1
                            }, 8, ["src", "onError"]))
                          : (__mf_16(), __mf_10("div", _hoisted_31, [
                              __mf_13(_component_v_icon, {
                                size: "30",
                                color: "grey"
                              }, {
                                default: __mf_20(() => [...(_cache[21] || (_cache[21] = [
                                  __mf_12("mdi-filmstrip-box-multiple", -1)
                                ]))]),
                                _: 1
                              })
                            ])),
                        __mf_13(_component_v_chip, {
                          class: "poster-badge",
                          size: "x-small",
                          color: item.has_cn ? 'success' : 'warning',
                          variant: "flat"
                        }, {
                          default: __mf_20(() => [
                            __mf_12(__mf_5(versionBadge(item)), 1)
                          ]),
                          _: 2
                        }, 1032, ["color"]),
                        (item.type === 'Series')
                          ? (__mf_16(), __mf_10("span", _hoisted_32, "剧集"))
                          : __mf_9("", true)
                      ]),
                      __mf_11("div", _hoisted_33, [
                        __mf_11("div", {
                          class: "title-line",
                          title: item.title
                        }, __mf_5(item.title), 9, _hoisted_34),
                        __mf_11("div", _hoisted_35, [
                          (item.created)
                            ? (__mf_16(), __mf_10("span", _hoisted_36, __mf_5(item.created) + " 入库", 1))
                            : (__mf_16(), __mf_10("span", _hoisted_37, __mf_5(item.year || '—'), 1))
                        ]),
                        (item.versions && item.versions.length > 1)
                          ? (__mf_16(), __mf_10("div", _hoisted_38, [
                              (__mf_16(true), __mf_10(__mf_6, null, __mf_17(item.versions, (v) => {
                                return (__mf_16(), __mf_8(_component_v_chip, {
                                  key: v.id,
                                  size: "x-small",
                                  color: v.has_cn ? 'success' : (v.existing ? 'info' : undefined),
                                  variant: "outlined"
                                }, {
                                  default: __mf_20(() => [
                                    __mf_12(__mf_5(v.label), 1)
                                  ]),
                                  _: 2
                                }, 1032, ["color"]))
                              }), 128))
                            ]))
                          : __mf_9("", true),
                        __mf_11("div", _hoisted_39, [
                          __mf_13(_component_v_chip, {
                            size: "x-small",
                            variant: "tonal"
                          }, {
                            default: __mf_20(() => [
                              __mf_12(__mf_5(item.sub_count ? item.sub_count + ' 条字幕轨' : '未知字幕'), 1)
                            ]),
                            _: 2
                          }, 1024),
                          (item.sub_langs && item.sub_langs.length)
                            ? (__mf_16(), __mf_8(_component_v_chip, {
                                key: 0,
                                size: "x-small",
                                variant: "text"
                              }, {
                                default: __mf_20(() => [
                                  __mf_12(__mf_5(item.sub_langs.slice(0, 3).join('/')), 1)
                                ]),
                                _: 2
                              }, 1024))
                            : __mf_9("", true)
                        ])
                      ]),
                      __mf_11("div", _hoisted_40, [
                        __mf_13(_component_v_btn, {
                          size: "small",
                          color: "primary",
                          variant: "tonal",
                          block: "",
                          onClick: $event => (openProbe(item))
                        }, {
                          default: __mf_20(() => [...(_cache[22] || (_cache[22] = [
                            __mf_12("机翻", -1)
                          ]))]),
                          _: 1
                        }, 8, ["onClick"])
                      ])
                    ]))
                  }), 128))
                ])),
            (!searching.value && searched.value && !items.value.length)
              ? (__mf_16(), __mf_10("div", _hoisted_41, " 没有匹配的影视条目 "))
              : __mf_9("", true)
          ]),
          _: 1
        })
      ]),
      _: 1
    }),
    __mf_13(_component_v_dialog, {
      modelValue: probeDialog.value,
      "onUpdate:modelValue": _cache[8] || (_cache[8] = $event => ((probeDialog).value = $event)),
      "max-width": "620",
      scrollable: ""
    }, {
      default: __mf_20(() => [
        __mf_13(_component_v_card, null, {
          default: __mf_20(() => [
            __mf_13(_component_v_card_item, null, {
              default: __mf_20(() => [
                __mf_13(_component_v_card_title, { class: "text-body-1 font-weight-bold" }, {
                  default: __mf_20(() => [
                    __mf_12(__mf_5(probeItem.value?.title || ''), 1)
                  ]),
                  _: 1
                }),
                __mf_13(_component_v_card_subtitle, { class: "text-caption" }, {
                  default: __mf_20(() => [
                    __mf_12(__mf_5(probeVideo.value || ''), 1)
                  ]),
                  _: 1
                })
              ]),
              _: 1
            }),
            __mf_13(_component_v_card_text, null, {
              default: __mf_20(() => [
                (probeMessage.value)
                  ? (__mf_16(), __mf_8(_component_v_alert, {
                      key: 0,
                      type: "info",
                      variant: "tonal",
                      density: "compact",
                      class: "mb-3"
                    }, {
                      default: __mf_20(() => [
                        __mf_12(__mf_5(probeMessage.value), 1)
                      ]),
                      _: 1
                    }))
                  : __mf_9("", true),
                (probeError.value)
                  ? (__mf_16(), __mf_8(_component_v_alert, {
                      key: 1,
                      type: "error",
                      variant: "tonal",
                      density: "compact",
                      class: "mb-3"
                    }, {
                      default: __mf_20(() => [
                        __mf_12(__mf_5(probeError.value), 1)
                      ]),
                      _: 1
                    }))
                  : __mf_9("", true),
                (probeLoading.value)
                  ? (__mf_16(), __mf_10("div", _hoisted_42, [
                      __mf_13(_component_v_progress_circular, {
                        indeterminate: "",
                        color: "primary"
                      })
                    ]))
                  : __mf_9("", true),
                (!probeLoading.value && probeVersions.value.length > 1)
                  ? (__mf_16(), __mf_10("div", _hoisted_43, [
                      __mf_11("div", _hoisted_44, " 这个影片有 " + __mf_5(probeVersions.value.length) + " 个版本，选择要翻译的： ", 1),
                      (__mf_16(true), __mf_10(__mf_6, null, __mf_17(probeVersions.value, (v) => {
                        return (__mf_16(), __mf_8(_component_v_checkbox, {
                          key: v.id,
                          modelValue: selectedPaths.value,
                          "onUpdate:modelValue": _cache[4] || (_cache[4] = $event => ((selectedPaths).value = $event)),
                          value: v.path,
                          density: "compact",
                          "hide-details": "",
                          class: "version-item"
                        }, {
                          label: __mf_20(() => [
                            __mf_11("span", _hoisted_45, [
                              __mf_12(__mf_5(v.label) + " ", 1),
                              (v.size)
                                ? (__mf_16(), __mf_10("span", _hoisted_46, __mf_5(fmtSize(v.size)), 1))
                                : __mf_9("", true),
                              (v.has_cn)
                                ? (__mf_16(), __mf_8(_component_v_chip, {
                                    key: 1,
                                    size: "x-small",
                                    color: "success",
                                    variant: "tonal",
                                    class: "ms-2"
                                  }, {
                                    default: __mf_20(() => [...(_cache[23] || (_cache[23] = [
                                      __mf_12("已有中文", -1)
                                    ]))]),
                                    _: 1
                                  }))
                                : (v.existing)
                                  ? (__mf_16(), __mf_8(_component_v_chip, {
                                      key: 2,
                                      size: "x-small",
                                      color: "info",
                                      variant: "tonal",
                                      class: "ms-2"
                                    }, {
                                      default: __mf_20(() => [...(_cache[24] || (_cache[24] = [
                                        __mf_12("已翻译", -1)
                                      ]))]),
                                      _: 1
                                    }))
                                  : __mf_9("", true)
                            ])
                          ]),
                          _: 2
                        }, 1032, ["modelValue", "value"]))
                      }), 128))
                    ]))
                  : __mf_9("", true),
                (!probeLoading.value && selectedExisting.value > 0)
                  ? (__mf_16(), __mf_8(_component_v_alert, {
                      key: 4,
                      type: "warning",
                      variant: "tonal",
                      density: "compact",
                      class: "mb-3"
                    }, {
                      default: __mf_20(() => [
                        __mf_12(" 选中的版本里有 " + __mf_5(selectedExisting.value) + " 个已有中文字幕/译文，默认会重新翻译覆盖 ", 1)
                      ]),
                      _: 1
                    }))
                  : __mf_9("", true),
                (!probeLoading.value && selectedExisting.value > 0)
                  ? (__mf_16(), __mf_10("div", _hoisted_47, [
                      __mf_13(_component_v_switch, {
                        modelValue: forceRetranslate.value,
                        "onUpdate:modelValue": _cache[5] || (_cache[5] = $event => ((forceRetranslate).value = $event)),
                        color: "primary",
                        density: "compact",
                        "hide-details": "",
                        inset: "",
                        label: selectedExisting.value > 1 ? `重新翻译这 ${selectedExisting.value} 个文件` : '重新翻译'
                      }, null, 8, ["modelValue", "label"])
                    ]))
                  : __mf_9("", true),
                (!probeLoading.value)
                  ? (__mf_16(), __mf_8(_component_v_radio_group, {
                      key: 6,
                      modelValue: selectedTrack.value,
                      "onUpdate:modelValue": _cache[6] || (_cache[6] = $event => ((selectedTrack).value = $event)),
                      "hide-details": ""
                    }, {
                      default: __mf_20(() => [
                        __mf_13(_component_v_radio, {
                          value: -1,
                          label: "自动选择（优先英文，跳过图形字幕）"
                        }),
                        (__mf_16(true), __mf_10(__mf_6, null, __mf_17(probeStreams.value, (track) => {
                          return (__mf_16(), __mf_8(_component_v_radio, {
                            key: track.index,
                            value: track.index,
                            disabled: track.bitmap
                          }, {
                            label: __mf_20(() => [
                              __mf_11("span", _hoisted_48, [
                                __mf_12(" #" + __mf_5(track.index) + " · " + __mf_5(track.lang || '未知语言') + " ", 1),
                                (track.title)
                                  ? (__mf_16(), __mf_10("span", _hoisted_49, __mf_5(track.title), 1))
                                  : __mf_9("", true),
                                (track.bitmap)
                                  ? (__mf_16(), __mf_8(_component_v_chip, {
                                      key: 1,
                                      size: "x-small",
                                      color: "warning",
                                      variant: "tonal",
                                      class: "ml-2"
                                    }, {
                                      default: __mf_20(() => [...(_cache[25] || (_cache[25] = [
                                        __mf_12("图形字幕", -1)
                                      ]))]),
                                      _: 1
                                    }))
                                  : __mf_9("", true)
                              ])
                            ]),
                            _: 2
                          }, 1032, ["value", "disabled"]))
                        }), 128))
                      ]),
                      _: 1
                    }, 8, ["modelValue"]))
                  : __mf_9("", true)
              ]),
              _: 1
            }),
            __mf_13(_component_v_card_actions, { class: "px-4 pb-3" }, {
              default: __mf_20(() => [
                (!probeLoading.value)
                  ? (__mf_16(), __mf_10("span", _hoisted_50, "加入队列后在后台运行，可以关掉页面"))
                  : __mf_9("", true),
                __mf_13(_component_v_spacer),
                __mf_13(_component_v_btn, {
                  variant: "text",
                  onClick: _cache[7] || (_cache[7] = $event => (probeDialog.value = false))
                }, {
                  default: __mf_20(() => [...(_cache[26] || (_cache[26] = [
                    __mf_12("取消", -1)
                  ]))]),
                  _: 1
                }),
                __mf_13(_component_v_btn, {
                  color: "primary",
                  loading: starting.value,
                  onClick: confirmTranslate
                }, {
                  default: __mf_20(() => [...(_cache[27] || (_cache[27] = [
                    __mf_12("开始翻译", -1)
                  ]))]),
                  _: 1
                }, 8, ["loading"])
              ]),
              _: 1
            })
          ]),
          _: 1
        })
      ]),
      _: 1
    }, 8, ["modelValue"]),
    __mf_13(_component_v_dialog, {
      modelValue: startedDialog.value,
      "onUpdate:modelValue": _cache[11] || (_cache[11] = $event => ((startedDialog).value = $event)),
      "max-width": "500"
    }, {
      default: __mf_20(() => [
        __mf_13(_component_v_card, null, {
          default: __mf_20(() => [
            __mf_13(_component_v_card_item, null, {
              default: __mf_20(() => [
                __mf_11("div", _hoisted_51, [
                  __mf_13(_component_v_icon, {
                    color: "success",
                    size: "22"
                  }, {
                    default: __mf_20(() => [...(_cache[28] || (_cache[28] = [
                      __mf_12("mdi-check-circle", -1)
                    ]))]),
                    _: 1
                  }),
                  _cache[29] || (_cache[29] = __mf_11("span", { class: "started-title" }, "已转入后台翻译", -1))
                ]),
                __mf_13(_component_v_card_subtitle, { class: "text-caption" }, {
                  default: __mf_20(() => [
                    __mf_12(__mf_5(startedInfo.value?.title || ''), 1)
                  ]),
                  _: 1
                })
              ]),
              _: 1
            }),
            __mf_13(_component_v_card_text, null, {
              default: __mf_20(() => [
                __mf_11("div", _hoisted_52, [
                  _cache[30] || (_cache[30] = __mf_12(" 预计 ", -1)),
                  __mf_11("b", null, __mf_5(startedInfo.value?.eta_low) + "～" + __mf_5(startedInfo.value?.eta_high) + " 分钟", 1),
                  _cache[31] || (_cache[31] = __mf_12("完成， 大概 ", -1)),
                  __mf_11("b", null, __mf_5(finishClock.value), 1),
                  _cache[32] || (_cache[32] = __mf_12(" 前后就能在媒体库里看到中文字幕 ", -1))
                ]),
                __mf_13(_component_v_alert, {
                  type: "info",
                  variant: "tonal",
                  density: "compact",
                  class: "mt-3"
                }, {
                  default: __mf_20(() => [...(_cache[33] || (_cache[33] = [
                    __mf_12(" 可以关掉这个页面去做别的。翻译完成后会通过 MoviePilot 通知你， 字幕会自动写好并刷新媒体库，直接去观影就行。 ", -1)
                  ]))]),
                  _: 1
                }),
                (startedInfo.value && startedInfo.value.position > 1)
                  ? (__mf_16(), __mf_10("div", _hoisted_53, " 前面还有 " + __mf_5(startedInfo.value.position - 1) + " 个任务在排队，实际等待会更久 ", 1))
                  : __mf_9("", true),
                (runningThis.value)
                  ? (__mf_16(), __mf_10("div", _hoisted_54, [
                      __mf_11("div", _hoisted_55, [
                        __mf_11("span", _hoisted_56, __mf_5(stageText.value), 1)
                      ]),
                      __mf_11("div", _hoisted_57, [
                        __mf_11("span", _hoisted_58, __mf_5(current.value.current || ''), 1),
                        (current.value.eta)
                          ? (__mf_16(), __mf_10("span", _hoisted_59, "还剩约 " + __mf_5(fmt(current.value.eta)), 1))
                          : __mf_9("", true)
                      ]),
                      __mf_13(_component_v_progress_linear, {
                        "model-value": progress.value,
                        height: "5",
                        rounded: "",
                        class: "my-2"
                      }, null, 8, ["model-value"]),
                      __mf_11("div", _hoisted_60, [
                        (current.value.lines_total)
                          ? (__mf_16(), __mf_10("span", _hoisted_61, "第 " + __mf_5(current.value.lines_done) + "/" + __mf_5(current.value.lines_total) + " 行", 1))
                          : __mf_9("", true),
                        (current.value.total > 1)
                          ? (__mf_16(), __mf_10("span", _hoisted_62, "第 " + __mf_5(current.value.done) + "/" + __mf_5(current.value.total) + " 集", 1))
                          : __mf_9("", true),
                        (current.value.elapsed !== undefined)
                          ? (__mf_16(), __mf_10("span", _hoisted_63, "已用 " + __mf_5(fmt(current.value.elapsed)), 1))
                          : __mf_9("", true)
                      ])
                    ]))
                  : __mf_9("", true)
              ]),
              _: 1
            }),
            __mf_13(_component_v_card_actions, { class: "px-4 pb-3" }, {
              default: __mf_20(() => [
                __mf_13(_component_v_btn, {
                  variant: "text",
                  onClick: _cache[9] || (_cache[9] = $event => (startedDialog.value = false))
                }, {
                  default: __mf_20(() => [...(_cache[34] || (_cache[34] = [
                    __mf_12("留在这里看进度", -1)
                  ]))]),
                  _: 1
                }),
                __mf_13(_component_v_spacer),
                __mf_13(_component_v_btn, {
                  color: "primary",
                  onClick: _cache[10] || (_cache[10] = $event => (startedDialog.value = false))
                }, {
                  default: __mf_20(() => [...(_cache[35] || (_cache[35] = [
                    __mf_12("后台运行", -1)
                  ]))]),
                  _: 1
                })
              ]),
              _: 1
            })
          ]),
          _: 1
        })
      ]),
      _: 1
    }, 8, ["modelValue"]),
    __mf_13(_component_v_dialog, {
      modelValue: showHistory.value,
      "onUpdate:modelValue": _cache[12] || (_cache[12] = $event => ((showHistory).value = $event)),
      "max-width": "720",
      scrollable: ""
    }, {
      default: __mf_20(() => [
        __mf_13(_component_v_card, null, {
          default: __mf_20(() => [
            __mf_13(_component_v_card_item, null, {
              default: __mf_20(() => [
                __mf_13(_component_v_card_title, { class: "text-body-1 font-weight-bold" }, {
                  default: __mf_20(() => [...(_cache[36] || (_cache[36] = [
                    __mf_12("最近任务", -1)
                  ]))]),
                  _: 1
                })
              ]),
              _: 1
            }),
            __mf_13(_component_v_card_text, null, {
              default: __mf_20(() => [
                (__mf_16(true), __mf_10(__mf_6, null, __mf_17(history.value, (task) => {
                  return (__mf_16(), __mf_10("div", {
                    key: task.id,
                    class: "history-item"
                  }, [
                    __mf_13(_component_v_chip, {
                      size: "x-small",
                      color: stateColor(task.state),
                      variant: "flat"
                    }, {
                      default: __mf_20(() => [
                        __mf_12(__mf_5(stateText(task.state)), 1)
                      ]),
                      _: 2
                    }, 1032, ["color"]),
                    __mf_11("span", _hoisted_64, __mf_5(task.title), 1),
                    __mf_11("span", _hoisted_65, __mf_5(resultText(task)), 1),
                    __mf_11("span", _hoisted_66, __mf_5(task.finished), 1)
                  ]))
                }), 128)),
                (!history.value.length)
                  ? (__mf_16(), __mf_10("div", _hoisted_67, "还没有任务记录"))
                  : __mf_9("", true)
              ]),
              _: 1
            })
          ]),
          _: 1
        })
      ]),
      _: 1
    }, 8, ["modelValue"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-fcb1df2b"]]);

export { Page as default };
