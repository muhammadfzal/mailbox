export const luaScriptForLocking = `
  local val = redis.call('GET', KEYS[1])
  local ttl = tonumber(ARGV[1])
  if val == 'true' then
    return 1
  else
    if ttl then
      redis.call('SET', KEYS[1], 'true', 'EX', ttl)
    else
      redis.call('SET', KEYS[1], 'true')
    end
    return 0
  end
`
