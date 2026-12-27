# Older changes
## 1.10.2 (2026-12-12)
* (@GermanBluefox) For the Claude connector directory: every tool also has its title in `annotations.title`, state values declare their types, and the file tools link the documentation of the file storage (`@iobroker/mcp-server` 1.11.1)

## 1.10.1 (2026-12-10)
* (@GermanBluefox) Fixed: the port was listed twice in the used resources of the host (`@iobroker/webserver` reports it already)

## 1.10.0 (2026-12-05)
* (@GermanBluefox) States `info.sessions`, `info.lastRequest` and `info.clients` show open sessions and the last access (`@iobroker/mcp-server` 1.11.0)

## 1.9.6 (2026-12-04)
* (@GermanBluefox) The used port is reported to js-controller 8, which warns when a port is used twice. As a web extension the adapter uses the port of the web instance, so then nothing is reported

## 1.9.5 (2026-12-02)
* (@GermanBluefox) `search_adapter_repository`, `list_adapter_updates` and `upgrade_adapter` without a version work with js-controller 8, which keeps the content of the adapter repositories as files; before they found no adapter there (`@iobroker/mcp-server` 1.10.4)

## 1.9.4 (2026-12-02)
* (@GermanBluefox) Updated `@iobroker/testing` to 6.3.4: the tests failed with the js-controller 8 beta, so 1.9.3 was not published

## 1.9.3 (2026-12-02)
* (@GermanBluefox) Objects written over MCP carry `from` = `system.adapter.<instance>.mcp` and the user of the session, also for the CLI commands of `add_instance`, `delete_instance`, `upgrade_adapter` and `install_package` with a js-controller that supports it, so the audit log shows that a change came from MCP (`@iobroker/mcp-server` 1.10.3)

## 1.9.2 (2026-11-28)
* (@GermanBluefox) `set_object` no longer deletes the protected settings of an instance (`protectedNative`, e.g. the login and password of cloud and iot), stores a new password (`encryptedNative`) encrypted and writes the current user and time (`@iobroker/mcp-server` 1.10.1)
* (@GermanBluefox) Fixed: the memory grew with every new MCP session (about 0.5 MB each), because the sessions of clients that never end them were kept forever; a session is now closed after an hour without requests (`@iobroker/mcp-server` 1.10.2, #83)
* (@GermanBluefox) The settings define their width for every screen size

## 1.9.1 (2026-11-24)
* (@GermanBluefox) Release of 1.9.0, which was not published because the tests failed with the newest js-controller nightly (no changes in the adapter)

## 1.9.0 (2026-11-24)
* (@GermanBluefox) `get_script` returns a long source in parts (`offset`, `length`), like `read_file` (`@iobroker/mcp-server` 1.10.0)
* (@MarcoHe85) `get_object` returns an object that is too large for one answer in base64 parts (`offset`, `length`), checked with SHA-256 (`sha256`), for clients that get no download links (`@iobroker/mcp-server` 1.10.0)
* (@GermanBluefox) `list_devices`: a name (`smartName` without `smartType`) on one state of a detected device names that device instead of splitting the state off as a device of its own, and a room or function hidden from the smart home (`smartName: false`) is still the room or function of its devices (`@iobroker/mcp-server` 1.9.2)
* (@GermanBluefox) The permissions tab shows a hint that the MCP client has to reload the tools after the permissions were changed

## 1.8.1 (2026-10-27)
* (@GermanBluefox) Fixed: js-controller usually killed the instance with SIGKILL when stopping it, because the adapter never closed its server and the connections of the MCP clients

## 1.8.0 (2026-10-27)
* (@GermanBluefox) New tool `delete_orphan_states`: deletes the states without object found by `find_orphan_states`, but never a state with an object (`@iobroker/mcp-server` 1.9.0)

## 1.7.1 (2026-10-26)
* (@GermanBluefox) `find_orphan_states` no longer reports the upload progress of the adapters (`system.adapter.<adapter>.upload`), which js-controller writes without object on purpose (`@iobroker/mcp-server` 1.8.1)

## 1.7.0 (2026-10-26)
* (@GermanBluefox) Security: commands on a host need the "execute" right of the user, messages to adapters the "sendto" right, like in admin; a session is only offered the tools its user has the rights for (`@iobroker/mcp-server` 1.8.0)
* (@GermanBluefox) Every change made via MCP is logged with the user, the tool and its arguments; `get_logs` searches the messages for a text or a regular expression (`@iobroker/mcp-server` 1.8.0)
* (@GermanBluefox) `set_state` can wait for the confirmation of the device (`wait_ack`); new tools `wait_for_state` and `find_orphan_states` (`@iobroker/mcp-server` 1.8.0)
* (@GermanBluefox) `install_package` reports a done installation even if the instances could not be restarted afterwards (`@iobroker/mcp-server` 1.8.0)

## 1.6.2 (2026-10-26)
* (@GermanBluefox) Fixed: `get_logs` always returned `size: null` for the log file (`@iobroker/mcp-server` 1.7.1)

## 1.6.1 (2026-10-26)
* (@GermanBluefox) The settings show the MCP server URL to copy, for standalone mode and as a web extension
* (@GermanBluefox) Updated `@iobroker/webserver` to 3.4.0

## 1.6.0 (2026-10-26)
* (@GermanBluefox) Added the `check_permissions` tool: what the user of the MCP session may do with an object
* (@GermanBluefox) `install_package` reports whether the restarted instances came up again and their first log lines
* (@GermanBluefox) `get_states` returns `exists: false` for an unknown ID; `get_logs` returns the time of the newest line and the size of the log file
* (@GermanBluefox) A confirmation dismissed by the client explains how to turn off the confirmations instead of "Cancelled by the user"
* (@GermanBluefox) A wrong password is logged with the address and the User-Agent of the client
* (@GermanBluefox) Updated `@iobroker/mcp-server` to 1.7.0 and `@iobroker/webserver` to 3.3.2

## 1.5.1 (2026-10-24)
* (@GermanBluefox) The Default User is selected from a list of the ioBroker users

## 1.5.0 (2026-10-24)
* (@GermanBluefox) With authentication, the tools run with the permissions of the logged-in user instead of the Default User; the Default User is now only shown when authentication is off
* (@GermanBluefox) As a web extension, the default user of the `web` instance is used
* (@GermanBluefox) An upload link can only be used by the user that created it

## 1.4.0 (2026-10-24)
* (@GermanBluefox) Tool results are kept below the 1 MiB limit of MCP clients: lists are paged, other results are replaced by a download link (#63)
* (@GermanBluefox) Added the option "Allow download/upload links" (on by default): large files and results can be fetched and uploaded with curl, e.g. a `.tgz` for "install_package"

## 1.3.0 (2026-10-23)
* (@GermanBluefox) Added the option "Allow installing packages" (off by default, only for developers): MCP clients can install an adapter package from npm, GitHub, a URL or a `.tgz` file
* (@GermanBluefox) Added options to control instances, manage adapters, change scripts and send messages to adapters (all off by default) and to ask for a confirmation before dangerous actions
* (@GermanBluefox) Fixed: as a web extension the outdated built-in MCP server was loaded instead of `@iobroker/mcp-server`

## 1.2.1 (2026-10-19)
* (@Garfonso) Fixed: with "Allow object changes" enabled, MCP clients received no tools at all in some installations (ioBroker/ioBroker.mcp#70)
* (@GermanBluefox) `set_states` checks the write permission of all states first and writes nothing if one of them may not be written by the Default User (ioBroker/ioBroker.mcp#71)
* (@GermanBluefox) Completed the translations of the OAuth settings (ioBroker/ioBroker.mcp#73)

## 1.1.7 (2026-09-15)
* (@GermanBluefox) Added instructions for connecting ChatGPT and Claude (via ioBroker Remote or directly)
* (@GermanBluefox) Added IP address selector
* (@GermanBluefox) New option "Mark setting states as destructive" (default on): `set_state`/`set_states` can be declared as non-destructive writes

## 1.1.4 (2026-09-03)
* (@GermanBluefox) `read_file` reads large files in chunks: new optional `offset`/`length` parameters, at most 512 KiB per call by default; the result now contains `size`, `offset`, `length`, `truncated` and `nextOffset` (MCP clients reject tool results above 1 MB, ioBroker/ioBroker.mcp#63)

## 1.1.3 (2026-09-03)
* (ioBroker-Bot) Adapter requires admin >= 7.8.23 now.
* (@GermanBluefox) Updated packages

## 1.1.2 (2026-08-26)
* (@GermanBluefox) Node.js 22 is required now
* (@GermanBluefox) Corrected OAuth page

## 1.1.0 (2026-08-04)
* (@GermanBluefox) Added OAuth: MCP clients can now be connected through a browser login instead of a manually created token
* (@GermanBluefox) OAuth also works as a web extension, using the host `web` instance as the authorization server (requires OAuth enabled there too)
* (@GermanBluefox) Updated `@iobroker/mcp-server` and `@iobroker/webserver`

## 1.0.11 (2026-07-02)
* (@GermanBluefox) Default port was changed to 8011
* (@GermanBluefox) Corrected the issue with authentication

## 1.0.8 (2026-06-18)
* (@GermanBluefox) Used `@iobroker/mcp-server` package

## 1.0.5 (2026-06-17)
* (@GermanBluefox) Added debug for ICMP ping and TCP probe in `ping_host` tool

## 1.0.2 (2026-06-13)
* (@GermanBluefox) Some repo checker errors were fixed

## 1.0.0 (2026-06-12)
* (@GermanBluefox) Allowed node 18

## 0.3.1 (2026-06-11)
* (@GermanBluefox) Added `search_adapter_repository` tool to search the whole adapter repository (not only installed adapters)
* (@GermanBluefox) Added `ping_host` tool (ICMP ping + optional TCP probe) for network diagnostics

## 0.2.5 (2026-06-11)
* (@GermanBluefox) Supported direct import of MCP server

## 0.2.0 (2026-06-11)
* (@GermanBluefox) Many changes: see the previous changelog entry

## 0.1.5 (2026-06-11)
* (@GermanBluefox) Added wildcard support to `get_states` (e.g. `hue.0.*.brightness`)
* (@GermanBluefox) Added `set_states` for writing multiple states in one call (scenes/group actions)
* (@GermanBluefox) Added `delete_object` and `create_state` tools (gated by *Allow object/file changes*)
* (@GermanBluefox) Added `create_scene` tool that creates scenes for the ioBroker `scenes` adapter
* (@GermanBluefox) Added file management tools: `list_files`, `file_exists`, `delete_file`, `rename_file`, `mkdir`
* (@GermanBluefox) Added `list_adapters` to list installed adapters with metadata
* (@GermanBluefox) Extended `search_objects` with `type` and `adapter` filters; the keyword now also matches object names
* (@GermanBluefox) Extended `history_query` with the aggregations `count`, `minmax`, `percentile`, `quantile` and `integral`

## 0.1.4 (2026-05-28)
* (@GermanBluefox) Initial development

## 0.0.1 (2025-01-03)
* Initial release with basic web server functionality
*Configurable port, bind address, authentication, and SSL
