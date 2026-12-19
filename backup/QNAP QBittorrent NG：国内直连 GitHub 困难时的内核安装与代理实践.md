> **适用人群**：国内 QNAP NAS 用户，直连 GitHub 困难（DNS 超时 / TLS 握手失败 / 大文件下载中断）。
> **适用对象**：[QBittorrent NG](https://www.myqnap.org/product/qbittorrent-ng/)（MyQNAP / forum-nas.fr 出品的 QPKG 壳）。
> **引擎内核**：[userdocs/qbittorrent-nox-static](https://github.com/userdocs/qbittorrent-nox-static)。
>
> 本文只保留**经验证有效的正确路径**，不含排查过程的弯路。

---

## 0. 一句话原理

这个 QPKG 只是“壳”，真正的 qBittorrent 内核由壳自带的 **manager（`bin/qbt-manager`，Go 程序）** 从 GitHub 下载。
**壳判断“引擎是否已安装”，依据的是它自己写的元数据文件（`data/engine-release.json` + `data/selected.txt`），而不是 `bin/` 目录里有没有二进制文件。**

因此：
- 手动把内核塞进 `bin/` 或 `engine-update/`，壳**依然显示“引擎未安装”**；
- 唯一干净的解法 = **让 manager 自己走代理完成“下载 → 校验 → 写元数据 → 启动”**。

---

## 1. manager 下载内核的过程，以及它验证哪些文件或信息

### 1.1 触发方式

- 在 QTS App Center 启动 Qbittorrent 这个 QPKG；
- 浏览器打开 manager 管理界面：`https://<NAS_IP>:18686`（自签证书，忽略警告）；
- 在仪表盘 / Update Center 点击 **Install（安装引擎）**。

> qBittorrent 本身的 WebUI 在 `https://<NAS_IP>:18687`，BT 端口 TCP/UDP 16881。

### 1.2 manager 的安装动作序列（来自 manager.log 实测）

每次点击安装，manager 固定执行：

```
[INSTALL] First installation requested
→ 选定 tag，例如 release-5.3.1_v2.1.3
→ 选定架构对应的 asset，例如 armv7-qbittorrent-nox
→ 从 GitHub 下载该 asset
→ 校验 size 与 SHA-256
→ 原子写入 bin/qbittorrent-nox
→ 写元数据：data/engine-release.json、data/selected.txt
→ 启动引擎
```

### 1.3 manager 锁定并校验的信息（以 armv7 为例）

| 项目 | 值（示例） |
|---|---|
| tag | `release-5.3.1_v2.1.3` |
| version | `5.3.1` |
| branch | `v2` |
| architecture | `armv7` |
| asset | `armv7-qbittorrent-nox` |
| size_bytes | `60494432` |
| sha256 | `6d807819a578e9c933dbacf4ce8ea513cec58b39b2d14c4825978f1f4733616a` |

manager 下载后会核对 **文件大小** 与 **SHA-256**，全部通过才写入并写元数据；不一致则判定失败。

> 注：`engine-update/qbittorrent-nox` 这个 staged 路径只有 shell 脚本 `upgrade.sh` 认；**manager（Go 程序）不读它**，点 WebUI 安装时不会使用 staged 文件。所以离线塞文件这条路走不通。

### 1.4 典型失败原因（国内网络）

manager.log 里会看到：
- `lookup api.github.com on [...]:53 i/o timeout` —— DNS 解析失败（常见于 DNS 指向了无法解析公网的解析器）；
- `TLS handshake timeout` / `unexpected EOF` —— 到 GitHub CDN 的 HTTPS 连接被中断；
- 60MB 大文件下载中途断开，manager **不断点续传**，直接失败。

---

## 2. 如何修改 start.sh，让 manager 下载内核时走代理

### 2.1 为什么改 start.sh

- manager 是 **Go 程序，只认环境变量 `HTTPS_PROXY` / `HTTP_PROXY`**；它不读 QTS 图形界面里设的系统代理，也不读 curl 配置。
- manager 进程在 **`start.sh`** 里被拉起，所以在它启动前注入环境变量即可被继承。
- 不要改 `start-qbt.sh`（那是启动 BT 引擎的，改了会让 BT 流量走代理）；
- `Qbittorrent.sh` 是更外层 wrapper，能用但不如在 start.sh 的 manager 启动处直观。

### 2.2 修改位置

在 `/share/CACHEDEV2_DATA/.qpkg/Qbittorrent/start.sh` 中，**调用 `install-manager.sh` 之前**插入代理 export。

原始片段：
```sh
qbt_tmp_prepare_manager || exit 1

"$ROOT/stop.sh" || { echo 'Could not stop all previous application processes; refusing duplicate launch' >&2; exit 1; }

# ALWAYS select/probe the current architecture before starting. ...
"$ROOT/install-manager.sh"
```

改为：
```sh
qbt_tmp_prepare_manager || exit 1

# >>> 临时代理：仅用于 manager 连接 GitHub 下载/校验内核 >>>
export HTTP_PROXY=http://代理IP:端口
export HTTPS_PROXY=http://代理IP:端口
export NO_PROXY=127.0.0.1,localhost,::1
# <<< 代理配置结束 <<<

"$ROOT/stop.sh" || { echo 'Could not stop all previous application processes; refusing duplicate launch' >&2; exit 1; }

# ALWAYS select/probe the current architecture before starting. ...
"$ROOT/install-manager.sh"
```

- HTTP 代理写 `http://IP:port`；SOCKS5 代理写 `socks5h://IP:port`（`h` 表示 DNS 也走代理，可顺带绕开 DNS 污染）。
- `set -eu` 下这几行 export 是安全的。

### 2.3 生效方式

- 在 **App Center 里停止再启动整个 Qbittorrent**（不是只重启引擎），让 manager 进程重新读环境变量。
- 然后到 `https://<NAS_IP>:18686` 点 **Install**，内核即可快速下载并安装。

### 2.4 安装成功后的收尾（推荐）

安装完成后，**把这几行 export 用 `#` 注释掉**，避免日常运行时 BT 流量和 WebUI 误走代理，影响速度与稳定性：

```sh
# export HTTP_PROXY=http://代理IP:端口
# export HTTPS_PROXY=http://代理IP:端口
# export NO_PROXY=127.0.0.1,localhost,::1
```

> 下次需要更新引擎时，再临时取消注释、重启 QPKG、点更新即可。

### 2.5 验证代理是否真的被 manager 用上

在 NAS SSH 上，用与 manager 相同的环境变量测试：
```sh
export HTTPS_PROXY=http://代理IP:端口
curl -IL https://api.github.com
```
能快速返回 `200`，说明 manager 下载内核这关网络已通。

---

## 3. engine-release.json 与 selected.txt 的作用

这两个文件位于 `<QPKG>/data/` 目录（实际路径 `/share/CACHEDEV2_DATA/.qpkg/Qbittorrent/data/`，运行时软链到 `/opt/Qbittorrent/data/`），是**壳判断“引擎是否已安装 / 是否启动”的权威依据**。

### 3.1 engine-release.json —— 引擎安装凭证

正规安装成功后由 manager 写出。示例：
```json
{
  "tag": "release-5.3.1_v2.1.3",
  "version": "5.3.1",
  "branch": "v2",
  "architecture": "armv7",
  "asset": "armv7-qbittorrent-nox",
  "size_bytes": 60494432,
  "sha256": "6d807819a578e9c933dbacf4ce8ea513cec58b39b2d14c4825978f1f4733616a",
  "github_prerelease": false
}
```

- **只要它存在且内容自洽，配合 `bin/qbittorrent-nox` 实体文件，壳就显示“引擎已安装”。**
- 它缺失时，即使 `bin/` 里已有内核，壳仍显示“引擎未安装”。

### 3.2 selected.txt —— 引擎启动开关

- 内容为选中的分支，例如 `v2`。
- `start.sh` 依据它决定是否拉起引擎；**存在且非空** → 引擎会被启动。
- 若它缺失或为空，引擎不会被引擎管理流程拉起。

### 3.3 同目录其它文件（了解即可，无需干预）

| 文件 | 作用 | 处理建议 |
|---|---|---|
| `update-check-cache.json` | manager 上次检查更新的版本缓存 | 自动刷新，无需管 |
| `update-history.json` | 安装/更新历史记录（含早期失败记录） | 纯日志，可留可清空为 `[]` |
| `engine-migration-pending/` | 迁移中断锁；存在且非 `active|restored` 会锁死引擎启动 | 正常安装后不应存在；若存在需处理 |

---

## 4. 复盘：问题根因与正确解法

- **根因**：NAS 无法直连 GitHub（DNS + TLS 超时）→ manager 下不动内核 → 写不出 `engine-release.json` / `selected.txt` → 壳判定“引擎未安装”。
- **正确解法**：给 manager（Go 进程，只认 `HTTPS_PROXY`/`HTTP_PROXY` 环境变量）在 `start.sh` 中注入代理 → 让它自己走正规流程下载 + 校验 + 写元数据 → 一次到位。
- **无效做法**：手动把内核放进 `bin/` 或 `engine-update/`——壳认的是它自己写的元数据，不是目录里有没有文件。

### 验证引擎已正常安装

```sh
/share/CACHEDEV2_DATA/.qpkg/Qbittorrent/bin/qbittorrent-nox --version
```
能打印版本，且 `https://<NAS_IP>:18687` WebUI 可正常打开，即完成。
