var Deserializers = {}
Deserializers["UnityEngine.JointSpring"] = function (request, data, root) {
  var i6118 = root || request.c( 'UnityEngine.JointSpring' )
  var i6119 = data
  i6118.spring = i6119[0]
  i6118.damper = i6119[1]
  i6118.targetPosition = i6119[2]
  return i6118
}

Deserializers["UnityEngine.JointMotor"] = function (request, data, root) {
  var i6120 = root || request.c( 'UnityEngine.JointMotor' )
  var i6121 = data
  i6120.m_TargetVelocity = i6121[0]
  i6120.m_Force = i6121[1]
  i6120.m_FreeSpin = i6121[2]
  return i6120
}

Deserializers["UnityEngine.JointLimits"] = function (request, data, root) {
  var i6122 = root || request.c( 'UnityEngine.JointLimits' )
  var i6123 = data
  i6122.m_Min = i6123[0]
  i6122.m_Max = i6123[1]
  i6122.m_Bounciness = i6123[2]
  i6122.m_BounceMinVelocity = i6123[3]
  i6122.m_ContactDistance = i6123[4]
  i6122.minBounce = i6123[5]
  i6122.maxBounce = i6123[6]
  return i6122
}

Deserializers["UnityEngine.JointDrive"] = function (request, data, root) {
  var i6124 = root || request.c( 'UnityEngine.JointDrive' )
  var i6125 = data
  i6124.m_PositionSpring = i6125[0]
  i6124.m_PositionDamper = i6125[1]
  i6124.m_MaximumForce = i6125[2]
  i6124.m_UseAcceleration = i6125[3]
  return i6124
}

Deserializers["UnityEngine.SoftJointLimitSpring"] = function (request, data, root) {
  var i6126 = root || request.c( 'UnityEngine.SoftJointLimitSpring' )
  var i6127 = data
  i6126.m_Spring = i6127[0]
  i6126.m_Damper = i6127[1]
  return i6126
}

Deserializers["UnityEngine.SoftJointLimit"] = function (request, data, root) {
  var i6128 = root || request.c( 'UnityEngine.SoftJointLimit' )
  var i6129 = data
  i6128.m_Limit = i6129[0]
  i6128.m_Bounciness = i6129[1]
  i6128.m_ContactDistance = i6129[2]
  return i6128
}

Deserializers["UnityEngine.WheelFrictionCurve"] = function (request, data, root) {
  var i6130 = root || request.c( 'UnityEngine.WheelFrictionCurve' )
  var i6131 = data
  i6130.m_ExtremumSlip = i6131[0]
  i6130.m_ExtremumValue = i6131[1]
  i6130.m_AsymptoteSlip = i6131[2]
  i6130.m_AsymptoteValue = i6131[3]
  i6130.m_Stiffness = i6131[4]
  return i6130
}

Deserializers["UnityEngine.JointAngleLimits2D"] = function (request, data, root) {
  var i6132 = root || request.c( 'UnityEngine.JointAngleLimits2D' )
  var i6133 = data
  i6132.m_LowerAngle = i6133[0]
  i6132.m_UpperAngle = i6133[1]
  return i6132
}

Deserializers["UnityEngine.JointMotor2D"] = function (request, data, root) {
  var i6134 = root || request.c( 'UnityEngine.JointMotor2D' )
  var i6135 = data
  i6134.m_MotorSpeed = i6135[0]
  i6134.m_MaximumMotorTorque = i6135[1]
  return i6134
}

Deserializers["UnityEngine.JointSuspension2D"] = function (request, data, root) {
  var i6136 = root || request.c( 'UnityEngine.JointSuspension2D' )
  var i6137 = data
  i6136.m_DampingRatio = i6137[0]
  i6136.m_Frequency = i6137[1]
  i6136.m_Angle = i6137[2]
  return i6136
}

Deserializers["UnityEngine.JointTranslationLimits2D"] = function (request, data, root) {
  var i6138 = root || request.c( 'UnityEngine.JointTranslationLimits2D' )
  var i6139 = data
  i6138.m_LowerTranslation = i6139[0]
  i6138.m_UpperTranslation = i6139[1]
  return i6138
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Transform"] = function (request, data, root) {
  var i6140 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Transform' )
  var i6141 = data
  i6140.position = new pc.Vec3( i6141[0], i6141[1], i6141[2] )
  i6140.scale = new pc.Vec3( i6141[3], i6141[4], i6141[5] )
  i6140.rotation = new pc.Quat(i6141[6], i6141[7], i6141[8], i6141[9])
  return i6140
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.ParticleSystem"] = function (request, data, root) {
  var i6142 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.ParticleSystem' )
  var i6143 = data
  i6142.main = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.MainModule', i6143[0], i6142.main)
  i6142.colorBySpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorBySpeedModule', i6143[1], i6142.colorBySpeed)
  i6142.colorOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorOverLifetimeModule', i6143[2], i6142.colorOverLifetime)
  i6142.emission = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.EmissionModule', i6143[3], i6142.emission)
  i6142.rotationBySpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationBySpeedModule', i6143[4], i6142.rotationBySpeed)
  i6142.rotationOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationOverLifetimeModule', i6143[5], i6142.rotationOverLifetime)
  i6142.shape = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ShapeModule', i6143[6], i6142.shape)
  i6142.sizeBySpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeBySpeedModule', i6143[7], i6142.sizeBySpeed)
  i6142.sizeOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeOverLifetimeModule', i6143[8], i6142.sizeOverLifetime)
  i6142.textureSheetAnimation = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.TextureSheetAnimationModule', i6143[9], i6142.textureSheetAnimation)
  i6142.velocityOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.VelocityOverLifetimeModule', i6143[10], i6142.velocityOverLifetime)
  i6142.noise = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.NoiseModule', i6143[11], i6142.noise)
  i6142.inheritVelocity = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.InheritVelocityModule', i6143[12], i6142.inheritVelocity)
  i6142.forceOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ForceOverLifetimeModule', i6143[13], i6142.forceOverLifetime)
  i6142.limitVelocityOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.LimitVelocityOverLifetimeModule', i6143[14], i6142.limitVelocityOverLifetime)
  i6142.useAutoRandomSeed = !!i6143[15]
  i6142.randomSeed = i6143[16]
  return i6142
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.MainModule"] = function (request, data, root) {
  var i6144 = root || new pc.ParticleSystemMain()
  var i6145 = data
  i6144.duration = i6145[0]
  i6144.loop = !!i6145[1]
  i6144.prewarm = !!i6145[2]
  i6144.startDelay = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i6145[3], i6144.startDelay)
  i6144.startLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i6145[4], i6144.startLifetime)
  i6144.startSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i6145[5], i6144.startSpeed)
  i6144.startSize3D = !!i6145[6]
  i6144.startSizeX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i6145[7], i6144.startSizeX)
  i6144.startSizeY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i6145[8], i6144.startSizeY)
  i6144.startSizeZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i6145[9], i6144.startSizeZ)
  i6144.startRotation3D = !!i6145[10]
  i6144.startRotationX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i6145[11], i6144.startRotationX)
  i6144.startRotationY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i6145[12], i6144.startRotationY)
  i6144.startRotationZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i6145[13], i6144.startRotationZ)
  i6144.startColor = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient', i6145[14], i6144.startColor)
  i6144.gravityModifier = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i6145[15], i6144.gravityModifier)
  i6144.simulationSpace = i6145[16]
  request.r(i6145[17], i6145[18], 0, i6144, 'customSimulationSpace')
  i6144.simulationSpeed = i6145[19]
  i6144.useUnscaledTime = !!i6145[20]
  i6144.scalingMode = i6145[21]
  i6144.playOnAwake = !!i6145[22]
  i6144.maxParticles = i6145[23]
  i6144.emitterVelocityMode = i6145[24]
  i6144.stopAction = i6145[25]
  return i6144
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve"] = function (request, data, root) {
  var i6146 = root || new pc.MinMaxCurve()
  var i6147 = data
  i6146.mode = i6147[0]
  i6146.curveMin = new pc.AnimationCurve( { keys_flow: i6147[1] } )
  i6146.curveMax = new pc.AnimationCurve( { keys_flow: i6147[2] } )
  i6146.curveMultiplier = i6147[3]
  i6146.constantMin = i6147[4]
  i6146.constantMax = i6147[5]
  return i6146
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient"] = function (request, data, root) {
  var i6148 = root || new pc.MinMaxGradient()
  var i6149 = data
  i6148.mode = i6149[0]
  i6148.gradientMin = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient', i6149[1], i6148.gradientMin)
  i6148.gradientMax = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient', i6149[2], i6148.gradientMax)
  i6148.colorMin = new pc.Color(i6149[3], i6149[4], i6149[5], i6149[6])
  i6148.colorMax = new pc.Color(i6149[7], i6149[8], i6149[9], i6149[10])
  return i6148
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient"] = function (request, data, root) {
  var i6150 = root || request.c( 'Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient' )
  var i6151 = data
  i6150.mode = i6151[0]
  var i6153 = i6151[1]
  var i6152 = []
  for(var i = 0; i < i6153.length; i += 1) {
    i6152.push( request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey', i6153[i + 0]) );
  }
  i6150.colorKeys = i6152
  var i6155 = i6151[2]
  var i6154 = []
  for(var i = 0; i < i6155.length; i += 1) {
    i6154.push( request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey', i6155[i + 0]) );
  }
  i6150.alphaKeys = i6154
  return i6150
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorBySpeedModule"] = function (request, data, root) {
  var i6156 = root || new pc.ParticleSystemColorBySpeed()
  var i6157 = data
  i6156.enabled = !!i6157[0]
  i6156.color = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient', i6157[1], i6156.color)
  i6156.range = new pc.Vec2( i6157[2], i6157[3] )
  return i6156
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey"] = function (request, data, root) {
  var i6160 = root || request.c( 'Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey' )
  var i6161 = data
  i6160.color = new pc.Color(i6161[0], i6161[1], i6161[2], i6161[3])
  i6160.time = i6161[4]
  return i6160
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey"] = function (request, data, root) {
  var i6164 = root || request.c( 'Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey' )
  var i6165 = data
  i6164.alpha = i6165[0]
  i6164.time = i6165[1]
  return i6164
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorOverLifetimeModule"] = function (request, data, root) {
  var i6166 = root || new pc.ParticleSystemColorOverLifetime()
  var i6167 = data
  i6166.enabled = !!i6167[0]
  i6166.color = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient', i6167[1], i6166.color)
  return i6166
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.EmissionModule"] = function (request, data, root) {
  var i6168 = root || new pc.ParticleSystemEmitter()
  var i6169 = data
  i6168.enabled = !!i6169[0]
  i6168.rateOverTime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i6169[1], i6168.rateOverTime)
  i6168.rateOverDistance = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i6169[2], i6168.rateOverDistance)
  var i6171 = i6169[3]
  var i6170 = []
  for(var i = 0; i < i6171.length; i += 1) {
    i6170.push( request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Burst', i6171[i + 0]) );
  }
  i6168.bursts = i6170
  return i6168
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Burst"] = function (request, data, root) {
  var i6174 = root || new pc.ParticleSystemBurst()
  var i6175 = data
  i6174.count = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i6175[0], i6174.count)
  i6174.cycleCount = i6175[1]
  i6174.minCount = i6175[2]
  i6174.maxCount = i6175[3]
  i6174.repeatInterval = i6175[4]
  i6174.time = i6175[5]
  return i6174
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationBySpeedModule"] = function (request, data, root) {
  var i6176 = root || new pc.ParticleSystemRotationBySpeed()
  var i6177 = data
  i6176.enabled = !!i6177[0]
  i6176.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i6177[1], i6176.x)
  i6176.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i6177[2], i6176.y)
  i6176.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i6177[3], i6176.z)
  i6176.separateAxes = !!i6177[4]
  i6176.range = new pc.Vec2( i6177[5], i6177[6] )
  return i6176
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationOverLifetimeModule"] = function (request, data, root) {
  var i6178 = root || new pc.ParticleSystemRotationOverLifetime()
  var i6179 = data
  i6178.enabled = !!i6179[0]
  i6178.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i6179[1], i6178.x)
  i6178.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i6179[2], i6178.y)
  i6178.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i6179[3], i6178.z)
  i6178.separateAxes = !!i6179[4]
  return i6178
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ShapeModule"] = function (request, data, root) {
  var i6180 = root || new pc.ParticleSystemShape()
  var i6181 = data
  i6180.enabled = !!i6181[0]
  i6180.shapeType = i6181[1]
  i6180.randomDirectionAmount = i6181[2]
  i6180.sphericalDirectionAmount = i6181[3]
  i6180.randomPositionAmount = i6181[4]
  i6180.alignToDirection = !!i6181[5]
  i6180.radius = i6181[6]
  i6180.radiusMode = i6181[7]
  i6180.radiusSpread = i6181[8]
  i6180.radiusSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i6181[9], i6180.radiusSpeed)
  i6180.radiusThickness = i6181[10]
  i6180.angle = i6181[11]
  i6180.length = i6181[12]
  i6180.boxThickness = new pc.Vec3( i6181[13], i6181[14], i6181[15] )
  i6180.meshShapeType = i6181[16]
  request.r(i6181[17], i6181[18], 0, i6180, 'mesh')
  request.r(i6181[19], i6181[20], 0, i6180, 'meshRenderer')
  request.r(i6181[21], i6181[22], 0, i6180, 'skinnedMeshRenderer')
  i6180.useMeshMaterialIndex = !!i6181[23]
  i6180.meshMaterialIndex = i6181[24]
  i6180.useMeshColors = !!i6181[25]
  i6180.normalOffset = i6181[26]
  i6180.arc = i6181[27]
  i6180.arcMode = i6181[28]
  i6180.arcSpread = i6181[29]
  i6180.arcSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i6181[30], i6180.arcSpeed)
  i6180.donutRadius = i6181[31]
  i6180.position = new pc.Vec3( i6181[32], i6181[33], i6181[34] )
  i6180.rotation = new pc.Vec3( i6181[35], i6181[36], i6181[37] )
  i6180.scale = new pc.Vec3( i6181[38], i6181[39], i6181[40] )
  return i6180
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeBySpeedModule"] = function (request, data, root) {
  var i6182 = root || new pc.ParticleSystemSizeBySpeed()
  var i6183 = data
  i6182.enabled = !!i6183[0]
  i6182.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i6183[1], i6182.x)
  i6182.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i6183[2], i6182.y)
  i6182.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i6183[3], i6182.z)
  i6182.separateAxes = !!i6183[4]
  i6182.range = new pc.Vec2( i6183[5], i6183[6] )
  return i6182
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeOverLifetimeModule"] = function (request, data, root) {
  var i6184 = root || new pc.ParticleSystemSizeOverLifetime()
  var i6185 = data
  i6184.enabled = !!i6185[0]
  i6184.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i6185[1], i6184.x)
  i6184.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i6185[2], i6184.y)
  i6184.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i6185[3], i6184.z)
  i6184.separateAxes = !!i6185[4]
  return i6184
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.TextureSheetAnimationModule"] = function (request, data, root) {
  var i6186 = root || new pc.ParticleSystemTextureSheetAnimation()
  var i6187 = data
  i6186.enabled = !!i6187[0]
  i6186.mode = i6187[1]
  i6186.animation = i6187[2]
  i6186.numTilesX = i6187[3]
  i6186.numTilesY = i6187[4]
  i6186.useRandomRow = !!i6187[5]
  i6186.frameOverTime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i6187[6], i6186.frameOverTime)
  i6186.startFrame = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i6187[7], i6186.startFrame)
  i6186.cycleCount = i6187[8]
  i6186.rowIndex = i6187[9]
  i6186.flipU = i6187[10]
  i6186.flipV = i6187[11]
  i6186.spriteCount = i6187[12]
  var i6189 = i6187[13]
  var i6188 = []
  for(var i = 0; i < i6189.length; i += 2) {
  request.r(i6189[i + 0], i6189[i + 1], 2, i6188, '')
  }
  i6186.sprites = i6188
  return i6186
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.VelocityOverLifetimeModule"] = function (request, data, root) {
  var i6192 = root || new pc.ParticleSystemVelocityOverLifetime()
  var i6193 = data
  i6192.enabled = !!i6193[0]
  i6192.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i6193[1], i6192.x)
  i6192.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i6193[2], i6192.y)
  i6192.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i6193[3], i6192.z)
  i6192.radial = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i6193[4], i6192.radial)
  i6192.speedModifier = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i6193[5], i6192.speedModifier)
  i6192.space = i6193[6]
  i6192.orbitalX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i6193[7], i6192.orbitalX)
  i6192.orbitalY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i6193[8], i6192.orbitalY)
  i6192.orbitalZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i6193[9], i6192.orbitalZ)
  i6192.orbitalOffsetX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i6193[10], i6192.orbitalOffsetX)
  i6192.orbitalOffsetY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i6193[11], i6192.orbitalOffsetY)
  i6192.orbitalOffsetZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i6193[12], i6192.orbitalOffsetZ)
  return i6192
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.NoiseModule"] = function (request, data, root) {
  var i6194 = root || new pc.ParticleSystemNoise()
  var i6195 = data
  i6194.enabled = !!i6195[0]
  i6194.separateAxes = !!i6195[1]
  i6194.strengthX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i6195[2], i6194.strengthX)
  i6194.strengthY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i6195[3], i6194.strengthY)
  i6194.strengthZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i6195[4], i6194.strengthZ)
  i6194.frequency = i6195[5]
  i6194.damping = !!i6195[6]
  i6194.octaveCount = i6195[7]
  i6194.octaveMultiplier = i6195[8]
  i6194.octaveScale = i6195[9]
  i6194.quality = i6195[10]
  i6194.scrollSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i6195[11], i6194.scrollSpeed)
  i6194.scrollSpeedMultiplier = i6195[12]
  i6194.remapEnabled = !!i6195[13]
  i6194.remapX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i6195[14], i6194.remapX)
  i6194.remapY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i6195[15], i6194.remapY)
  i6194.remapZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i6195[16], i6194.remapZ)
  i6194.positionAmount = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i6195[17], i6194.positionAmount)
  i6194.rotationAmount = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i6195[18], i6194.rotationAmount)
  i6194.sizeAmount = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i6195[19], i6194.sizeAmount)
  return i6194
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.InheritVelocityModule"] = function (request, data, root) {
  var i6196 = root || new pc.ParticleSystemInheritVelocity()
  var i6197 = data
  i6196.enabled = !!i6197[0]
  i6196.mode = i6197[1]
  i6196.curve = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i6197[2], i6196.curve)
  return i6196
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ForceOverLifetimeModule"] = function (request, data, root) {
  var i6198 = root || new pc.ParticleSystemForceOverLifetime()
  var i6199 = data
  i6198.enabled = !!i6199[0]
  i6198.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i6199[1], i6198.x)
  i6198.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i6199[2], i6198.y)
  i6198.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i6199[3], i6198.z)
  i6198.space = i6199[4]
  i6198.randomized = !!i6199[5]
  return i6198
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.LimitVelocityOverLifetimeModule"] = function (request, data, root) {
  var i6200 = root || new pc.ParticleSystemLimitVelocityOverLifetime()
  var i6201 = data
  i6200.enabled = !!i6201[0]
  i6200.limit = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i6201[1], i6200.limit)
  i6200.limitX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i6201[2], i6200.limitX)
  i6200.limitY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i6201[3], i6200.limitY)
  i6200.limitZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i6201[4], i6200.limitZ)
  i6200.dampen = i6201[5]
  i6200.separateAxes = !!i6201[6]
  i6200.space = i6201[7]
  i6200.drag = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i6201[8], i6200.drag)
  i6200.multiplyDragByParticleSize = !!i6201[9]
  i6200.multiplyDragByParticleVelocity = !!i6201[10]
  return i6200
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.ParticleSystemRenderer"] = function (request, data, root) {
  var i6202 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.ParticleSystemRenderer' )
  var i6203 = data
  i6202.enabled = !!i6203[0]
  request.r(i6203[1], i6203[2], 0, i6202, 'sharedMaterial')
  var i6205 = i6203[3]
  var i6204 = []
  for(var i = 0; i < i6205.length; i += 2) {
  request.r(i6205[i + 0], i6205[i + 1], 2, i6204, '')
  }
  i6202.sharedMaterials = i6204
  i6202.receiveShadows = !!i6203[4]
  i6202.shadowCastingMode = i6203[5]
  i6202.sortingLayerID = i6203[6]
  i6202.sortingOrder = i6203[7]
  i6202.lightmapIndex = i6203[8]
  i6202.lightmapSceneIndex = i6203[9]
  i6202.lightmapScaleOffset = new pc.Vec4( i6203[10], i6203[11], i6203[12], i6203[13] )
  i6202.lightProbeUsage = i6203[14]
  i6202.reflectionProbeUsage = i6203[15]
  request.r(i6203[16], i6203[17], 0, i6202, 'mesh')
  i6202.meshCount = i6203[18]
  i6202.activeVertexStreamsCount = i6203[19]
  i6202.alignment = i6203[20]
  i6202.renderMode = i6203[21]
  i6202.sortMode = i6203[22]
  i6202.lengthScale = i6203[23]
  i6202.velocityScale = i6203[24]
  i6202.cameraVelocityScale = i6203[25]
  i6202.normalDirection = i6203[26]
  i6202.sortingFudge = i6203[27]
  i6202.minParticleSize = i6203[28]
  i6202.maxParticleSize = i6203[29]
  i6202.pivot = new pc.Vec3( i6203[30], i6203[31], i6203[32] )
  request.r(i6203[33], i6203[34], 0, i6202, 'trailMaterial')
  return i6202
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.GameObject"] = function (request, data, root) {
  var i6208 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.GameObject' )
  var i6209 = data
  i6208.name = i6209[0]
  i6208.tagId = i6209[1]
  i6208.enabled = !!i6209[2]
  i6208.isStatic = !!i6209[3]
  i6208.layer = i6209[4]
  return i6208
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material"] = function (request, data, root) {
  var i6210 = root || new pc.UnityMaterial()
  var i6211 = data
  i6210.name = i6211[0]
  request.r(i6211[1], i6211[2], 0, i6210, 'shader')
  i6210.renderQueue = i6211[3]
  i6210.enableInstancing = !!i6211[4]
  var i6213 = i6211[5]
  var i6212 = []
  for(var i = 0; i < i6213.length; i += 1) {
    i6212.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter', i6213[i + 0]) );
  }
  i6210.floatParameters = i6212
  var i6215 = i6211[6]
  var i6214 = []
  for(var i = 0; i < i6215.length; i += 1) {
    i6214.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter', i6215[i + 0]) );
  }
  i6210.colorParameters = i6214
  var i6217 = i6211[7]
  var i6216 = []
  for(var i = 0; i < i6217.length; i += 1) {
    i6216.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter', i6217[i + 0]) );
  }
  i6210.vectorParameters = i6216
  var i6219 = i6211[8]
  var i6218 = []
  for(var i = 0; i < i6219.length; i += 1) {
    i6218.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter', i6219[i + 0]) );
  }
  i6210.textureParameters = i6218
  var i6221 = i6211[9]
  var i6220 = []
  for(var i = 0; i < i6221.length; i += 1) {
    i6220.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag', i6221[i + 0]) );
  }
  i6210.materialFlags = i6220
  return i6210
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter"] = function (request, data, root) {
  var i6224 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter' )
  var i6225 = data
  i6224.name = i6225[0]
  i6224.value = i6225[1]
  return i6224
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter"] = function (request, data, root) {
  var i6228 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter' )
  var i6229 = data
  i6228.name = i6229[0]
  i6228.value = new pc.Color(i6229[1], i6229[2], i6229[3], i6229[4])
  return i6228
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter"] = function (request, data, root) {
  var i6232 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter' )
  var i6233 = data
  i6232.name = i6233[0]
  i6232.value = new pc.Vec4( i6233[1], i6233[2], i6233[3], i6233[4] )
  return i6232
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter"] = function (request, data, root) {
  var i6236 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter' )
  var i6237 = data
  i6236.name = i6237[0]
  request.r(i6237[1], i6237[2], 0, i6236, 'value')
  return i6236
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag"] = function (request, data, root) {
  var i6240 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag' )
  var i6241 = data
  i6240.name = i6241[0]
  i6240.enabled = !!i6241[1]
  return i6240
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Texture2D"] = function (request, data, root) {
  var i6242 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Texture2D' )
  var i6243 = data
  i6242.name = i6243[0]
  i6242.width = i6243[1]
  i6242.height = i6243[2]
  i6242.mipmapCount = i6243[3]
  i6242.anisoLevel = i6243[4]
  i6242.filterMode = i6243[5]
  i6242.hdr = !!i6243[6]
  i6242.format = i6243[7]
  i6242.wrapMode = i6243[8]
  i6242.alphaIsTransparency = !!i6243[9]
  i6242.alphaSource = i6243[10]
  i6242.graphicsFormat = i6243[11]
  i6242.sRGBTexture = !!i6243[12]
  i6242.desiredColorSpace = i6243[13]
  i6242.wrapU = i6243[14]
  i6242.wrapV = i6243[15]
  return i6242
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh"] = function (request, data, root) {
  var i6244 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh' )
  var i6245 = data
  i6244.name = i6245[0]
  i6244.halfPrecision = !!i6245[1]
  i6244.useUInt32IndexFormat = !!i6245[2]
  i6244.vertexCount = i6245[3]
  i6244.aabb = i6245[4]
  var i6247 = i6245[5]
  var i6246 = []
  for(var i = 0; i < i6247.length; i += 1) {
    i6246.push( !!i6247[i + 0] );
  }
  i6244.streams = i6246
  i6244.vertices = i6245[6]
  var i6249 = i6245[7]
  var i6248 = []
  for(var i = 0; i < i6249.length; i += 1) {
    i6248.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh', i6249[i + 0]) );
  }
  i6244.subMeshes = i6248
  var i6251 = i6245[8]
  var i6250 = []
  for(var i = 0; i < i6251.length; i += 16) {
    i6250.push( new pc.Mat4().setData(i6251[i + 0], i6251[i + 1], i6251[i + 2], i6251[i + 3],  i6251[i + 4], i6251[i + 5], i6251[i + 6], i6251[i + 7],  i6251[i + 8], i6251[i + 9], i6251[i + 10], i6251[i + 11],  i6251[i + 12], i6251[i + 13], i6251[i + 14], i6251[i + 15]) );
  }
  i6244.bindposes = i6250
  var i6253 = i6245[9]
  var i6252 = []
  for(var i = 0; i < i6253.length; i += 1) {
    i6252.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape', i6253[i + 0]) );
  }
  i6244.blendShapes = i6252
  return i6244
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh"] = function (request, data, root) {
  var i6258 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh' )
  var i6259 = data
  i6258.triangles = i6259[0]
  return i6258
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape"] = function (request, data, root) {
  var i6264 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape' )
  var i6265 = data
  i6264.name = i6265[0]
  var i6267 = i6265[1]
  var i6266 = []
  for(var i = 0; i < i6267.length; i += 1) {
    i6266.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame', i6267[i + 0]) );
  }
  i6264.frames = i6266
  return i6264
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.RectTransform"] = function (request, data, root) {
  var i6268 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.RectTransform' )
  var i6269 = data
  i6268.pivot = new pc.Vec2( i6269[0], i6269[1] )
  i6268.anchorMin = new pc.Vec2( i6269[2], i6269[3] )
  i6268.anchorMax = new pc.Vec2( i6269[4], i6269[5] )
  i6268.sizeDelta = new pc.Vec2( i6269[6], i6269[7] )
  i6268.anchoredPosition3D = new pc.Vec3( i6269[8], i6269[9], i6269[10] )
  i6268.rotation = new pc.Quat(i6269[11], i6269[12], i6269[13], i6269[14])
  i6268.scale = new pc.Vec3( i6269[15], i6269[16], i6269[17] )
  return i6268
}

Deserializers["UnityEngine.UI.Slider"] = function (request, data, root) {
  var i6270 = root || request.c( 'UnityEngine.UI.Slider' )
  var i6271 = data
  request.r(i6271[0], i6271[1], 0, i6270, 'm_FillRect')
  request.r(i6271[2], i6271[3], 0, i6270, 'm_HandleRect')
  i6270.m_Direction = i6271[4]
  i6270.m_MinValue = i6271[5]
  i6270.m_MaxValue = i6271[6]
  i6270.m_WholeNumbers = !!i6271[7]
  i6270.m_Value = i6271[8]
  i6270.m_OnValueChanged = request.d('UnityEngine.UI.Slider+SliderEvent', i6271[9], i6270.m_OnValueChanged)
  i6270.m_Navigation = request.d('UnityEngine.UI.Navigation', i6271[10], i6270.m_Navigation)
  i6270.m_Transition = i6271[11]
  i6270.m_Colors = request.d('UnityEngine.UI.ColorBlock', i6271[12], i6270.m_Colors)
  i6270.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i6271[13], i6270.m_SpriteState)
  i6270.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i6271[14], i6270.m_AnimationTriggers)
  i6270.m_Interactable = !!i6271[15]
  request.r(i6271[16], i6271[17], 0, i6270, 'm_TargetGraphic')
  return i6270
}

Deserializers["UnityEngine.UI.Slider+SliderEvent"] = function (request, data, root) {
  var i6272 = root || request.c( 'UnityEngine.UI.Slider+SliderEvent' )
  var i6273 = data
  i6272.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i6273[0], i6272.m_PersistentCalls)
  return i6272
}

Deserializers["UnityEngine.Events.PersistentCallGroup"] = function (request, data, root) {
  var i6274 = root || request.c( 'UnityEngine.Events.PersistentCallGroup' )
  var i6275 = data
  var i6277 = i6275[0]
  var i6276 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Events.PersistentCall')))
  for(var i = 0; i < i6277.length; i += 1) {
    i6276.add(request.d('UnityEngine.Events.PersistentCall', i6277[i + 0]));
  }
  i6274.m_Calls = i6276
  return i6274
}

Deserializers["UnityEngine.Events.PersistentCall"] = function (request, data, root) {
  var i6280 = root || request.c( 'UnityEngine.Events.PersistentCall' )
  var i6281 = data
  request.r(i6281[0], i6281[1], 0, i6280, 'm_Target')
  i6280.m_TargetAssemblyTypeName = i6281[2]
  i6280.m_MethodName = i6281[3]
  i6280.m_Mode = i6281[4]
  i6280.m_Arguments = request.d('UnityEngine.Events.ArgumentCache', i6281[5], i6280.m_Arguments)
  i6280.m_CallState = i6281[6]
  return i6280
}

Deserializers["UnityEngine.UI.Navigation"] = function (request, data, root) {
  var i6282 = root || request.c( 'UnityEngine.UI.Navigation' )
  var i6283 = data
  i6282.m_Mode = i6283[0]
  i6282.m_WrapAround = !!i6283[1]
  request.r(i6283[2], i6283[3], 0, i6282, 'm_SelectOnUp')
  request.r(i6283[4], i6283[5], 0, i6282, 'm_SelectOnDown')
  request.r(i6283[6], i6283[7], 0, i6282, 'm_SelectOnLeft')
  request.r(i6283[8], i6283[9], 0, i6282, 'm_SelectOnRight')
  return i6282
}

Deserializers["UnityEngine.UI.ColorBlock"] = function (request, data, root) {
  var i6284 = root || request.c( 'UnityEngine.UI.ColorBlock' )
  var i6285 = data
  i6284.m_NormalColor = new pc.Color(i6285[0], i6285[1], i6285[2], i6285[3])
  i6284.m_HighlightedColor = new pc.Color(i6285[4], i6285[5], i6285[6], i6285[7])
  i6284.m_PressedColor = new pc.Color(i6285[8], i6285[9], i6285[10], i6285[11])
  i6284.m_SelectedColor = new pc.Color(i6285[12], i6285[13], i6285[14], i6285[15])
  i6284.m_DisabledColor = new pc.Color(i6285[16], i6285[17], i6285[18], i6285[19])
  i6284.m_ColorMultiplier = i6285[20]
  i6284.m_FadeDuration = i6285[21]
  return i6284
}

Deserializers["UnityEngine.UI.SpriteState"] = function (request, data, root) {
  var i6286 = root || request.c( 'UnityEngine.UI.SpriteState' )
  var i6287 = data
  request.r(i6287[0], i6287[1], 0, i6286, 'm_HighlightedSprite')
  request.r(i6287[2], i6287[3], 0, i6286, 'm_PressedSprite')
  request.r(i6287[4], i6287[5], 0, i6286, 'm_SelectedSprite')
  request.r(i6287[6], i6287[7], 0, i6286, 'm_DisabledSprite')
  return i6286
}

Deserializers["UnityEngine.UI.AnimationTriggers"] = function (request, data, root) {
  var i6288 = root || request.c( 'UnityEngine.UI.AnimationTriggers' )
  var i6289 = data
  i6288.m_NormalTrigger = i6289[0]
  i6288.m_HighlightedTrigger = i6289[1]
  i6288.m_PressedTrigger = i6289[2]
  i6288.m_SelectedTrigger = i6289[3]
  i6288.m_DisabledTrigger = i6289[4]
  return i6288
}

Deserializers["ComboVfx"] = function (request, data, root) {
  var i6290 = root || request.c( 'ComboVfx' )
  var i6291 = data
  i6290.comboCount = i6291[0]
  request.r(i6291[1], i6291[2], 0, i6290, 'comboText')
  request.r(i6291[3], i6291[4], 0, i6290, 'comboSlider')
  request.r(i6291[5], i6291[6], 0, i6290, 'fillSlider')
  request.r(i6291[7], i6291[8], 0, i6290, 'flameRed')
  request.r(i6291[9], i6291[10], 0, i6290, 'flameViolet')
  request.r(i6291[11], i6291[12], 0, i6290, 'flameBlue')
  var i6293 = i6291[13]
  var i6292 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.GameObject')))
  for(var i = 0; i < i6293.length; i += 2) {
  request.r(i6293[i + 0], i6293[i + 1], 1, i6292, '')
  }
  i6290.prefabTextVfxs = i6292
  request.r(i6291[14], i6291[15], 0, i6290, 'parentSpawnVfx')
  i6290.offsetSpawnTextVfx = new pc.Vec3( i6291[16], i6291[17], i6291[18] )
  request.r(i6291[19], i6291[20], 0, i6290, 'lvCtr')
  request.r(i6291[21], i6291[22], 0, i6290, 'noticeNewMaxComboVfx')
  request.r(i6291[23], i6291[24], 0, i6290, 'posSpawnNotice')
  i6290.timeCount = i6291[25]
  return i6290
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer"] = function (request, data, root) {
  var i6296 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer' )
  var i6297 = data
  i6296.cullTransparentMesh = !!i6297[0]
  return i6296
}

Deserializers["UnityEngine.UI.Image"] = function (request, data, root) {
  var i6298 = root || request.c( 'UnityEngine.UI.Image' )
  var i6299 = data
  request.r(i6299[0], i6299[1], 0, i6298, 'm_Sprite')
  i6298.m_Type = i6299[2]
  i6298.m_PreserveAspect = !!i6299[3]
  i6298.m_FillCenter = !!i6299[4]
  i6298.m_FillMethod = i6299[5]
  i6298.m_FillAmount = i6299[6]
  i6298.m_FillClockwise = !!i6299[7]
  i6298.m_FillOrigin = i6299[8]
  i6298.m_UseSpriteMesh = !!i6299[9]
  i6298.m_PixelsPerUnitMultiplier = i6299[10]
  request.r(i6299[11], i6299[12], 0, i6298, 'm_Material')
  i6298.m_Maskable = !!i6299[13]
  i6298.m_Color = new pc.Color(i6299[14], i6299[15], i6299[16], i6299[17])
  i6298.m_RaycastTarget = !!i6299[18]
  i6298.m_RaycastPadding = new pc.Vec4( i6299[19], i6299[20], i6299[21], i6299[22] )
  return i6298
}

Deserializers["UnityEngine.UI.Text"] = function (request, data, root) {
  var i6300 = root || request.c( 'UnityEngine.UI.Text' )
  var i6301 = data
  i6300.m_FontData = request.d('UnityEngine.UI.FontData', i6301[0], i6300.m_FontData)
  i6300.m_Text = i6301[1]
  request.r(i6301[2], i6301[3], 0, i6300, 'm_Material')
  i6300.m_Maskable = !!i6301[4]
  i6300.m_Color = new pc.Color(i6301[5], i6301[6], i6301[7], i6301[8])
  i6300.m_RaycastTarget = !!i6301[9]
  i6300.m_RaycastPadding = new pc.Vec4( i6301[10], i6301[11], i6301[12], i6301[13] )
  return i6300
}

Deserializers["UnityEngine.UI.FontData"] = function (request, data, root) {
  var i6302 = root || request.c( 'UnityEngine.UI.FontData' )
  var i6303 = data
  request.r(i6303[0], i6303[1], 0, i6302, 'm_Font')
  i6302.m_FontSize = i6303[2]
  i6302.m_FontStyle = i6303[3]
  i6302.m_BestFit = !!i6303[4]
  i6302.m_MinSize = i6303[5]
  i6302.m_MaxSize = i6303[6]
  i6302.m_Alignment = i6303[7]
  i6302.m_AlignByGeometry = !!i6303[8]
  i6302.m_RichText = !!i6303[9]
  i6302.m_HorizontalOverflow = i6303[10]
  i6302.m_VerticalOverflow = i6303[11]
  i6302.m_LineSpacing = i6303[12]
  return i6302
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Canvas"] = function (request, data, root) {
  var i6304 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Canvas' )
  var i6305 = data
  i6304.enabled = !!i6305[0]
  i6304.planeDistance = i6305[1]
  i6304.referencePixelsPerUnit = i6305[2]
  i6304.isFallbackOverlay = !!i6305[3]
  i6304.renderMode = i6305[4]
  i6304.renderOrder = i6305[5]
  i6304.sortingLayerName = i6305[6]
  i6304.sortingOrder = i6305[7]
  i6304.scaleFactor = i6305[8]
  request.r(i6305[9], i6305[10], 0, i6304, 'worldCamera')
  i6304.overrideSorting = !!i6305[11]
  i6304.pixelPerfect = !!i6305[12]
  i6304.targetDisplay = i6305[13]
  i6304.overridePixelPerfect = !!i6305[14]
  return i6304
}

Deserializers["BetterOutline"] = function (request, data, root) {
  var i6306 = root || request.c( 'BetterOutline' )
  var i6307 = data
  i6306.m_EffectColor = new pc.Color(i6307[0], i6307[1], i6307[2], i6307[3])
  i6306.m_EffectDistance = new pc.Vec2( i6307[4], i6307[5] )
  i6306.m_UseGraphicAlpha = !!i6307[6]
  return i6306
}

Deserializers["Shipper"] = function (request, data, root) {
  var i6308 = root || request.c( 'Shipper' )
  var i6309 = data
  request.r(i6309[0], i6309[1], 0, i6308, 'animOrderAppear')
  request.r(i6309[2], i6309[3], 0, i6308, 'animShipperSmall')
  request.r(i6309[4], i6309[5], 0, i6308, 'parentSpawnItem')
  request.r(i6309[6], i6309[7], 0, i6308, 'cover')
  request.r(i6309[8], i6309[9], 0, i6308, 'itemOrderPrefab')
  request.r(i6309[10], i6309[11], 0, i6308, 'sliderTimer')
  request.r(i6309[12], i6309[13], 0, i6308, 'textTimer')
  request.r(i6309[14], i6309[15], 0, i6308, 'posAppear')
  request.r(i6309[16], i6309[17], 0, i6308, 'posDriveTo')
  request.r(i6309[18], i6309[19], 0, i6308, 'posDriveAway')
  request.r(i6309[20], i6309[21], 0, i6308, 'emotionHappy')
  request.r(i6309[22], i6309[23], 0, i6308, 'emotionAngry')
  var i6311 = i6309[24]
  var i6310 = new (System.Collections.Generic.List$1(Bridge.ns('ItemOrder')))
  for(var i = 0; i < i6311.length; i += 2) {
  request.r(i6311[i + 0], i6311[i + 1], 1, i6310, '')
  }
  i6308.itemOrders = i6310
  request.r(i6309[25], i6309[26], 0, i6308, 'levelCtr')
  i6308.isCompletedOrder = !!i6309[27]
  request.r(i6309[28], i6309[29], 0, i6308, 'emojiHappy')
  request.r(i6309[30], i6309[31], 0, i6308, 'emojiAngry')
  return i6308
}

Deserializers["UnityEngine.UI.HorizontalLayoutGroup"] = function (request, data, root) {
  var i6314 = root || request.c( 'UnityEngine.UI.HorizontalLayoutGroup' )
  var i6315 = data
  i6314.m_Spacing = i6315[0]
  i6314.m_ChildForceExpandWidth = !!i6315[1]
  i6314.m_ChildForceExpandHeight = !!i6315[2]
  i6314.m_ChildControlWidth = !!i6315[3]
  i6314.m_ChildControlHeight = !!i6315[4]
  i6314.m_ChildScaleWidth = !!i6315[5]
  i6314.m_ChildScaleHeight = !!i6315[6]
  i6314.m_ReverseArrangement = !!i6315[7]
  i6314.m_Padding = UnityEngine.RectOffset.FromPaddings(i6315[8], i6315[9], i6315[10], i6315[11])
  i6314.m_ChildAlignment = i6315[12]
  return i6314
}

Deserializers["UnityEngine.UI.Button"] = function (request, data, root) {
  var i6316 = root || request.c( 'UnityEngine.UI.Button' )
  var i6317 = data
  i6316.m_OnClick = request.d('UnityEngine.UI.Button+ButtonClickedEvent', i6317[0], i6316.m_OnClick)
  i6316.m_Navigation = request.d('UnityEngine.UI.Navigation', i6317[1], i6316.m_Navigation)
  i6316.m_Transition = i6317[2]
  i6316.m_Colors = request.d('UnityEngine.UI.ColorBlock', i6317[3], i6316.m_Colors)
  i6316.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i6317[4], i6316.m_SpriteState)
  i6316.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i6317[5], i6316.m_AnimationTriggers)
  i6316.m_Interactable = !!i6317[6]
  request.r(i6317[7], i6317[8], 0, i6316, 'm_TargetGraphic')
  return i6316
}

Deserializers["UnityEngine.UI.Button+ButtonClickedEvent"] = function (request, data, root) {
  var i6318 = root || request.c( 'UnityEngine.UI.Button+ButtonClickedEvent' )
  var i6319 = data
  i6318.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i6319[0], i6318.m_PersistentCalls)
  return i6318
}

Deserializers["UnityEngine.Events.ArgumentCache"] = function (request, data, root) {
  var i6320 = root || request.c( 'UnityEngine.Events.ArgumentCache' )
  var i6321 = data
  request.r(i6321[0], i6321[1], 0, i6320, 'm_ObjectArgument')
  i6320.m_ObjectArgumentAssemblyTypeName = i6321[2]
  i6320.m_IntArgument = i6321[3]
  i6320.m_FloatArgument = i6321[4]
  i6320.m_StringArgument = i6321[5]
  i6320.m_BoolArgument = !!i6321[6]
  return i6320
}

Deserializers["UnityEngine.UI.GraphicRaycaster"] = function (request, data, root) {
  var i6322 = root || request.c( 'UnityEngine.UI.GraphicRaycaster' )
  var i6323 = data
  i6322.m_IgnoreReversedGraphics = !!i6323[0]
  i6322.m_BlockingObjects = i6323[1]
  i6322.m_BlockingMask = UnityEngine.LayerMask.FromIntegerValue( i6323[2] )
  return i6322
}

Deserializers["ItemOrder"] = function (request, data, root) {
  var i6324 = root || request.c( 'ItemOrder' )
  var i6325 = data
  request.r(i6325[0], i6325[1], 0, i6324, 'bg')
  request.r(i6325[2], i6325[3], 0, i6324, 'normalBg')
  request.r(i6325[4], i6325[5], 0, i6324, 'saleBg')
  request.r(i6325[6], i6325[7], 0, i6324, 'iconSkewer1')
  request.r(i6325[8], i6325[9], 0, i6324, 'iconSkewer2')
  request.r(i6325[10], i6325[11], 0, i6324, 'iconSkewer3')
  request.r(i6325[12], i6325[13], 0, i6324, 'grayMaterial')
  request.r(i6325[14], i6325[15], 0, i6324, 'iconCompleted')
  request.r(i6325[16], i6325[17], 0, i6324, 'shipper')
  i6324.idSkewer = i6325[18]
  request.r(i6325[19], i6325[20], 0, i6324, 'level')
  i6324.isDone = !!i6325[21]
  i6324.isSaleItem = !!i6325[22]
  var i6327 = i6325[23]
  var i6326 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Transform')))
  for(var i = 0; i < i6327.length; i += 2) {
  request.r(i6327[i + 0], i6327[i + 1], 1, i6326, '')
  }
  i6324.posMoveInCompletedSkewers = i6326
  return i6324
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.SpriteRenderer"] = function (request, data, root) {
  var i6330 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.SpriteRenderer' )
  var i6331 = data
  i6330.enabled = !!i6331[0]
  request.r(i6331[1], i6331[2], 0, i6330, 'sharedMaterial')
  var i6333 = i6331[3]
  var i6332 = []
  for(var i = 0; i < i6333.length; i += 2) {
  request.r(i6333[i + 0], i6333[i + 1], 2, i6332, '')
  }
  i6330.sharedMaterials = i6332
  i6330.receiveShadows = !!i6331[4]
  i6330.shadowCastingMode = i6331[5]
  i6330.sortingLayerID = i6331[6]
  i6330.sortingOrder = i6331[7]
  i6330.lightmapIndex = i6331[8]
  i6330.lightmapSceneIndex = i6331[9]
  i6330.lightmapScaleOffset = new pc.Vec4( i6331[10], i6331[11], i6331[12], i6331[13] )
  i6330.lightProbeUsage = i6331[14]
  i6330.reflectionProbeUsage = i6331[15]
  i6330.color = new pc.Color(i6331[16], i6331[17], i6331[18], i6331[19])
  request.r(i6331[20], i6331[21], 0, i6330, 'sprite')
  i6330.flipX = !!i6331[22]
  i6330.flipY = !!i6331[23]
  i6330.drawMode = i6331[24]
  i6330.size = new pc.Vec2( i6331[25], i6331[26] )
  i6330.tileMode = i6331[27]
  i6330.adaptiveModeThreshold = i6331[28]
  i6330.maskInteraction = i6331[29]
  i6330.spriteSortPoint = i6331[30]
  return i6330
}

Deserializers["Grill"] = function (request, data, root) {
  var i6334 = root || request.c( 'Grill' )
  var i6335 = data
  var i6337 = i6335[0]
  var i6336 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.SpriteRenderer')))
  for(var i = 0; i < i6337.length; i += 2) {
  request.r(i6337[i + 0], i6337[i + 1], 1, i6336, '')
  }
  i6334.liSprRend = i6336
  var i6339 = i6335[1]
  var i6338 = new (System.Collections.Generic.List$1(Bridge.ns('System.String')))
  for(var i = 0; i < i6339.length; i += 1) {
    i6338.add(i6339[i + 0]);
  }
  i6334.liSprRendDefaultLayer = i6338
  request.r(i6335[2], i6335[3], 0, i6334, 'platePrefab')
  request.r(i6335[4], i6335[5], 0, i6334, 'skewerPrefab')
  request.r(i6335[6], i6335[7], 0, i6334, 'sprRendGrill')
  request.r(i6335[8], i6335[9], 0, i6334, 'lockGrillOB')
  request.r(i6335[10], i6335[11], 0, i6334, 'animSmoke')
  request.r(i6335[12], i6335[13], 0, i6334, 'sprOnePlace')
  request.r(i6335[14], i6335[15], 0, i6334, 'sprThreePlaces')
  request.r(i6335[16], i6335[17], 0, i6334, 'sprSale')
  request.r(i6335[18], i6335[19], 0, i6334, 'sprNotMatch3')
  request.r(i6335[20], i6335[21], 0, i6334, 'posSpawnPlate')
  i6334.offsetYPlate = i6335[22]
  i6334.grillUnlockType = i6335[23]
  i6334.grillType = i6335[24]
  i6334.numberSkewerUnlock = i6335[25]
  i6334.skewerTypeUnlock = i6335[26]
  i6334.numOfPosPlaceSkewers = i6335[27]
  i6334.isSaleGrill = !!i6335[28]
  i6334.maxPlace = i6335[29]
  var i6341 = i6335[30]
  var i6340 = new (System.Collections.Generic.List$1(Bridge.ns('PosPlaceAtGrill')))
  for(var i = 0; i < i6341.length; i += 1) {
    i6340.add(request.d('PosPlaceAtGrill', i6341[i + 0]));
  }
  i6334.posPlaceSkewers = i6340
  var i6343 = i6335[31]
  var i6342 = new (System.Collections.Generic.List$1(Bridge.ns('Plate')))
  for(var i = 0; i < i6343.length; i += 2) {
  request.r(i6343[i + 0], i6343[i + 1], 1, i6342, '')
  }
  i6334.plates = i6342
  request.r(i6335[32], i6335[33], 0, i6334, 'levelCtr')
  i6334.grillData = request.d('GrillData', i6335[34], i6334.grillData)
  i6334.sortingLayerPress = i6335[35]
  i6334._offSetDrag = new pc.Vec2( i6335[36], i6335[37] )
  var i6345 = i6335[38]
  var i6344 = new (System.Collections.Generic.List$1(Bridge.ns('System.Int32')))
  for(var i = 0; i < i6345.length; i += 1) {
    i6344.add(i6345[i + 0]);
  }
  i6334.liSprRendDefaultOrderLayer = i6344
  return i6334
}

Deserializers["PosPlaceAtGrill"] = function (request, data, root) {
  var i6352 = root || request.c( 'PosPlaceAtGrill' )
  var i6353 = data
  request.r(i6353[0], i6353[1], 0, i6352, 'grill')
  request.r(i6353[2], i6353[3], 0, i6352, 'pos')
  request.r(i6353[4], i6353[5], 0, i6352, 'skewerAtPos')
  return i6352
}

Deserializers["GrillData"] = function (request, data, root) {
  var i6356 = root || request.c( 'GrillData' )
  var i6357 = data
  i6356.grillType = i6357[0]
  i6356.typeUnlock = i6357[1]
  i6356.isSaleGrill = !!i6357[2]
  i6356.skewerTypeUnLocked = i6357[3]
  i6356.numOfPosSkewer = i6357[4]
  i6356.numberSkewerUnlock = i6357[5]
  i6356.rowIndex = i6357[6]
  i6356.colIndex = i6357[7]
  var i6359 = i6357[8]
  var i6358 = new (System.Collections.Generic.List$1(Bridge.ns('PlateData')))
  for(var i = 0; i < i6359.length; i += 1) {
    i6358.add(request.d('PlateData', i6359[i + 0]));
  }
  i6356.plateDatas = i6358
  var i6361 = i6357[9]
  var i6360 = new (System.Collections.Generic.List$1(Bridge.ns('SkewerData')))
  for(var i = 0; i < i6361.length; i += 1) {
    i6360.add(request.d('SkewerData', i6361[i + 0]));
  }
  i6356.skewerDatasOnGrill = i6360
  return i6356
}

Deserializers["PlateData"] = function (request, data, root) {
  var i6364 = root || request.c( 'PlateData' )
  var i6365 = data
  var i6367 = i6365[0]
  var i6366 = new (System.Collections.Generic.List$1(Bridge.ns('SkewerData')))
  for(var i = 0; i < i6367.length; i += 1) {
    i6366.add(request.d('SkewerData', i6367[i + 0]));
  }
  i6364.skewers = i6366
  return i6364
}

Deserializers["SkewerData"] = function (request, data, root) {
  var i6370 = root || request.c( 'SkewerData' )
  var i6371 = data
  i6370.skewerType = i6371[0]
  i6370.typeAppear = i6371[1]
  return i6370
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.BoxCollider2D"] = function (request, data, root) {
  var i6374 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.BoxCollider2D' )
  var i6375 = data
  i6374.usedByComposite = !!i6375[0]
  i6374.autoTiling = !!i6375[1]
  i6374.size = new pc.Vec2( i6375[2], i6375[3] )
  i6374.edgeRadius = i6375[4]
  i6374.enabled = !!i6375[5]
  i6374.isTrigger = !!i6375[6]
  i6374.usedByEffector = !!i6375[7]
  i6374.density = i6375[8]
  i6374.offset = new pc.Vec2( i6375[9], i6375[10] )
  request.r(i6375[11], i6375[12], 0, i6374, 'material')
  return i6374
}

Deserializers["SmokeGrill"] = function (request, data, root) {
  var i6376 = root || request.c( 'SmokeGrill' )
  var i6377 = data
  request.r(i6377[0], i6377[1], 0, i6376, 'anim')
  i6376.nameAnim = i6377[2]
  return i6376
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Animator"] = function (request, data, root) {
  var i6378 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Animator' )
  var i6379 = data
  request.r(i6379[0], i6379[1], 0, i6378, 'animatorController')
  request.r(i6379[2], i6379[3], 0, i6378, 'avatar')
  i6378.updateMode = i6379[4]
  i6378.hasTransformHierarchy = !!i6379[5]
  i6378.applyRootMotion = !!i6379[6]
  var i6381 = i6379[7]
  var i6380 = []
  for(var i = 0; i < i6381.length; i += 2) {
  request.r(i6381[i + 0], i6381[i + 1], 2, i6380, '')
  }
  i6378.humanBones = i6380
  i6378.enabled = !!i6379[8]
  return i6378
}

Deserializers["LockOfGrillOB"] = function (request, data, root) {
  var i6384 = root || request.c( 'LockOfGrillOB' )
  var i6385 = data
  var i6387 = i6385[0]
  var i6386 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.SpriteRenderer')))
  for(var i = 0; i < i6387.length; i += 2) {
  request.r(i6387[i + 0], i6387[i + 1], 1, i6386, '')
  }
  i6384.liSprRend = i6386
  var i6389 = i6385[1]
  var i6388 = new (System.Collections.Generic.List$1(Bridge.ns('System.String')))
  for(var i = 0; i < i6389.length; i += 1) {
    i6388.add(i6389[i + 0]);
  }
  i6384.liSprRendDefaultLayer = i6388
  request.r(i6385[2], i6385[3], 0, i6384, 'grill')
  request.r(i6385[4], i6385[5], 0, i6384, 'sprRendGrillLocked')
  request.r(i6385[6], i6385[7], 0, i6384, 'sprRendAdsUnlock')
  request.r(i6385[8], i6385[9], 0, i6384, 'sprRendSkewerUnlock')
  request.r(i6385[10], i6385[11], 0, i6384, 'sprLockedByNumber')
  request.r(i6385[12], i6385[13], 0, i6384, 'textLocked')
  request.r(i6385[14], i6385[15], 0, i6384, 'textNumberSkewer')
  request.r(i6385[16], i6385[17], 0, i6384, 'col')
  i6384.sortingLayerPress = i6385[18]
  i6384._offSetDrag = new pc.Vec2( i6385[19], i6385[20] )
  var i6391 = i6385[21]
  var i6390 = new (System.Collections.Generic.List$1(Bridge.ns('System.Int32')))
  for(var i = 0; i < i6391.length; i += 1) {
    i6390.add(i6391[i + 0]);
  }
  i6384.liSprRendDefaultOrderLayer = i6390
  return i6384
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.BoxCollider"] = function (request, data, root) {
  var i6392 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.BoxCollider' )
  var i6393 = data
  i6392.center = new pc.Vec3( i6393[0], i6393[1], i6393[2] )
  i6392.size = new pc.Vec3( i6393[3], i6393[4], i6393[5] )
  i6392.enabled = !!i6393[6]
  i6392.isTrigger = !!i6393[7]
  request.r(i6393[8], i6393[9], 0, i6392, 'material')
  return i6392
}

Deserializers["GrillMouseEvent"] = function (request, data, root) {
  var i6394 = root || request.c( 'GrillMouseEvent' )
  var i6395 = data
  request.r(i6395[0], i6395[1], 0, i6394, 'grill')
  return i6394
}

Deserializers["Plate"] = function (request, data, root) {
  var i6396 = root || request.c( 'Plate' )
  var i6397 = data
  var i6399 = i6397[0]
  var i6398 = new (System.Collections.Generic.List$1(Bridge.ns('posAtPlate')))
  for(var i = 0; i < i6399.length; i += 1) {
    i6398.add(request.d('posAtPlate', i6399[i + 0]));
  }
  i6396.posPlaceSkewers = i6398
  request.r(i6397[1], i6397[2], 0, i6396, 'skewerPrefab')
  request.r(i6397[3], i6397[4], 0, i6396, 'grill')
  return i6396
}

Deserializers["posAtPlate"] = function (request, data, root) {
  var i6402 = root || request.c( 'posAtPlate' )
  var i6403 = data
  request.r(i6403[0], i6403[1], 0, i6402, 'plate')
  request.r(i6403[2], i6403[3], 0, i6402, 'pos')
  request.r(i6403[4], i6403[5], 0, i6402, 'skewerAtPos')
  return i6402
}

Deserializers["Skewer"] = function (request, data, root) {
  var i6404 = root || request.c( 'Skewer' )
  var i6405 = data
  var i6407 = i6405[0]
  var i6406 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.SpriteRenderer')))
  for(var i = 0; i < i6407.length; i += 2) {
  request.r(i6407[i + 0], i6407[i + 1], 1, i6406, '')
  }
  i6404.liSprRend = i6406
  var i6409 = i6405[1]
  var i6408 = new (System.Collections.Generic.List$1(Bridge.ns('System.String')))
  for(var i = 0; i < i6409.length; i += 1) {
    i6408.add(i6409[i + 0]);
  }
  i6404.liSprRendDefaultLayer = i6408
  i6404.skewerType = i6405[2]
  i6404.skewerTypeAppear = i6405[3]
  request.r(i6405[4], i6405[5], 0, i6404, 'sprRend')
  request.r(i6405[6], i6405[7], 0, i6404, 'sprRendSkin')
  request.r(i6405[8], i6405[9], 0, i6404, 'sprSecret')
  var i6411 = i6405[10]
  var i6410 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Sprite')))
  for(var i = 0; i < i6411.length; i += 2) {
  request.r(i6411[i + 0], i6411[i + 1], 1, i6410, '')
  }
  i6404.sprIces = i6410
  request.r(i6405[11], i6405[12], 0, i6404, 'sprOutLine')
  request.r(i6405[13], i6405[14], 0, i6404, 'animBreakSecretSkin')
  request.r(i6405[15], i6405[16], 0, i6404, 'vfxBreakIce')
  request.r(i6405[17], i6405[18], 0, i6404, 'vfxSmoke')
  var i6413 = i6405[19]
  var i6412 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Transform')))
  for(var i = 0; i < i6413.length; i += 2) {
  request.r(i6413[i + 0], i6413[i + 1], 1, i6412, '')
  }
  i6404.posIces = i6412
  request.r(i6405[20], i6405[21], 0, i6404, 'rb')
  request.r(i6405[22], i6405[23], 0, i6404, 'col')
  request.r(i6405[24], i6405[25], 0, i6404, 'pickBox')
  request.r(i6405[26], i6405[27], 0, i6404, 'levelCtrl')
  i6404.curPosIn = request.d('PosPlaceAtGrill', i6405[28], i6404.curPosIn)
  i6404.lastPosIn = request.d('PosPlaceAtGrill', i6405[29], i6404.lastPosIn)
  i6404.posAtPlate = request.d('posAtPlate', i6405[30], i6404.posAtPlate)
  var i6415 = i6405[31]
  var i6414 = new (System.Collections.Generic.List$1(Bridge.ns('Grill')))
  for(var i = 0; i < i6415.length; i += 2) {
  request.r(i6415[i + 0], i6415[i + 1], 1, i6414, '')
  }
  i6404.colGrills = i6414
  i6404.defaultScale = new pc.Vec3( i6405[32], i6405[33], i6405[34] )
  i6404.pressScale = new pc.Vec3( i6405[35], i6405[36], i6405[37] )
  i6404.pressRo = new pc.Vec3( i6405[38], i6405[39], i6405[40] )
  i6404.putInToSound = i6405[41]
  i6404.pickUpSound = i6405[42]
  i6404.putDownSound = i6405[43]
  request.r(i6405[44], i6405[45], 0, i6404, 'parent')
  i6404.limitDistance = i6405[46]
  i6404._isPressing = !!i6405[47]
  i6404._isMoveByDragg = !!i6405[48]
  i6404.sortingLayerPress = i6405[49]
  i6404._offSetDrag = new pc.Vec2( i6405[50], i6405[51] )
  var i6417 = i6405[52]
  var i6416 = new (System.Collections.Generic.List$1(Bridge.ns('System.Int32')))
  for(var i = 0; i < i6417.length; i += 1) {
    i6416.add(i6417[i + 0]);
  }
  i6404.liSprRendDefaultOrderLayer = i6416
  return i6404
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Rigidbody2D"] = function (request, data, root) {
  var i6422 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Rigidbody2D' )
  var i6423 = data
  i6422.bodyType = i6423[0]
  request.r(i6423[1], i6423[2], 0, i6422, 'material')
  i6422.simulated = !!i6423[3]
  i6422.useAutoMass = !!i6423[4]
  i6422.mass = i6423[5]
  i6422.drag = i6423[6]
  i6422.angularDrag = i6423[7]
  i6422.gravityScale = i6423[8]
  i6422.collisionDetectionMode = i6423[9]
  i6422.sleepMode = i6423[10]
  i6422.constraints = i6423[11]
  return i6422
}

Deserializers["SkewerMouseEvent"] = function (request, data, root) {
  var i6424 = root || request.c( 'SkewerMouseEvent' )
  var i6425 = data
  request.r(i6425[0], i6425[1], 0, i6424, 'skewer')
  return i6424
}

Deserializers["PlateCompleted"] = function (request, data, root) {
  var i6426 = root || request.c( 'PlateCompleted' )
  var i6427 = data
  request.r(i6427[0], i6427[1], 0, i6426, 'sprPlate')
  var i6429 = i6427[2]
  var i6428 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Transform')))
  for(var i = 0; i < i6429.length; i += 2) {
  request.r(i6429[i + 0], i6429[i + 1], 1, i6428, '')
  }
  i6426.posMoveInCompletedSkewers = i6428
  request.r(i6427[3], i6427[4], 0, i6426, 'vfxStar')
  i6426.canChoose = !!i6427[5]
  i6426.originPos = new pc.Vec3( i6427[6], i6427[7], i6427[8] )
  return i6426
}

Deserializers["TMPro.TextMeshProUGUI"] = function (request, data, root) {
  var i6430 = root || request.c( 'TMPro.TextMeshProUGUI' )
  var i6431 = data
  i6430.m_hasFontAssetChanged = !!i6431[0]
  request.r(i6431[1], i6431[2], 0, i6430, 'm_baseMaterial')
  i6430.m_maskOffset = new pc.Vec4( i6431[3], i6431[4], i6431[5], i6431[6] )
  i6430.m_text = i6431[7]
  i6430.m_isRightToLeft = !!i6431[8]
  request.r(i6431[9], i6431[10], 0, i6430, 'm_fontAsset')
  request.r(i6431[11], i6431[12], 0, i6430, 'm_sharedMaterial')
  var i6433 = i6431[13]
  var i6432 = []
  for(var i = 0; i < i6433.length; i += 2) {
  request.r(i6433[i + 0], i6433[i + 1], 2, i6432, '')
  }
  i6430.m_fontSharedMaterials = i6432
  request.r(i6431[14], i6431[15], 0, i6430, 'm_fontMaterial')
  var i6435 = i6431[16]
  var i6434 = []
  for(var i = 0; i < i6435.length; i += 2) {
  request.r(i6435[i + 0], i6435[i + 1], 2, i6434, '')
  }
  i6430.m_fontMaterials = i6434
  i6430.m_fontColor32 = UnityEngine.Color32.ConstructColor(i6431[17], i6431[18], i6431[19], i6431[20])
  i6430.m_fontColor = new pc.Color(i6431[21], i6431[22], i6431[23], i6431[24])
  i6430.m_enableVertexGradient = !!i6431[25]
  i6430.m_colorMode = i6431[26]
  i6430.m_fontColorGradient = request.d('TMPro.VertexGradient', i6431[27], i6430.m_fontColorGradient)
  request.r(i6431[28], i6431[29], 0, i6430, 'm_fontColorGradientPreset')
  request.r(i6431[30], i6431[31], 0, i6430, 'm_spriteAsset')
  i6430.m_tintAllSprites = !!i6431[32]
  request.r(i6431[33], i6431[34], 0, i6430, 'm_StyleSheet')
  i6430.m_TextStyleHashCode = i6431[35]
  i6430.m_overrideHtmlColors = !!i6431[36]
  i6430.m_faceColor = UnityEngine.Color32.ConstructColor(i6431[37], i6431[38], i6431[39], i6431[40])
  i6430.m_fontSize = i6431[41]
  i6430.m_fontSizeBase = i6431[42]
  i6430.m_fontWeight = i6431[43]
  i6430.m_enableAutoSizing = !!i6431[44]
  i6430.m_fontSizeMin = i6431[45]
  i6430.m_fontSizeMax = i6431[46]
  i6430.m_fontStyle = i6431[47]
  i6430.m_HorizontalAlignment = i6431[48]
  i6430.m_VerticalAlignment = i6431[49]
  i6430.m_textAlignment = i6431[50]
  i6430.m_characterSpacing = i6431[51]
  i6430.m_wordSpacing = i6431[52]
  i6430.m_lineSpacing = i6431[53]
  i6430.m_lineSpacingMax = i6431[54]
  i6430.m_paragraphSpacing = i6431[55]
  i6430.m_charWidthMaxAdj = i6431[56]
  i6430.m_enableWordWrapping = !!i6431[57]
  i6430.m_wordWrappingRatios = i6431[58]
  i6430.m_overflowMode = i6431[59]
  request.r(i6431[60], i6431[61], 0, i6430, 'm_linkedTextComponent')
  request.r(i6431[62], i6431[63], 0, i6430, 'parentLinkedComponent')
  i6430.m_enableKerning = !!i6431[64]
  i6430.m_enableExtraPadding = !!i6431[65]
  i6430.checkPaddingRequired = !!i6431[66]
  i6430.m_isRichText = !!i6431[67]
  i6430.m_parseCtrlCharacters = !!i6431[68]
  i6430.m_isOrthographic = !!i6431[69]
  i6430.m_isCullingEnabled = !!i6431[70]
  i6430.m_horizontalMapping = i6431[71]
  i6430.m_verticalMapping = i6431[72]
  i6430.m_uvLineOffset = i6431[73]
  i6430.m_geometrySortingOrder = i6431[74]
  i6430.m_IsTextObjectScaleStatic = !!i6431[75]
  i6430.m_VertexBufferAutoSizeReduction = !!i6431[76]
  i6430.m_useMaxVisibleDescender = !!i6431[77]
  i6430.m_pageToDisplay = i6431[78]
  i6430.m_margin = new pc.Vec4( i6431[79], i6431[80], i6431[81], i6431[82] )
  i6430.m_isUsingLegacyAnimationComponent = !!i6431[83]
  i6430.m_isVolumetricText = !!i6431[84]
  request.r(i6431[85], i6431[86], 0, i6430, 'm_Material')
  i6430.m_Maskable = !!i6431[87]
  i6430.m_Color = new pc.Color(i6431[88], i6431[89], i6431[90], i6431[91])
  i6430.m_RaycastTarget = !!i6431[92]
  i6430.m_RaycastPadding = new pc.Vec4( i6431[93], i6431[94], i6431[95], i6431[96] )
  return i6430
}

Deserializers["TMPro.VertexGradient"] = function (request, data, root) {
  var i6436 = root || request.c( 'TMPro.VertexGradient' )
  var i6437 = data
  i6436.topLeft = new pc.Color(i6437[0], i6437[1], i6437[2], i6437[3])
  i6436.topRight = new pc.Color(i6437[4], i6437[5], i6437[6], i6437[7])
  i6436.bottomLeft = new pc.Color(i6437[8], i6437[9], i6437[10], i6437[11])
  i6436.bottomRight = new pc.Color(i6437[12], i6437[13], i6437[14], i6437[15])
  return i6436
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.AudioSource"] = function (request, data, root) {
  var i6438 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.AudioSource' )
  var i6439 = data
  request.r(i6439[0], i6439[1], 0, i6438, 'clip')
  request.r(i6439[2], i6439[3], 0, i6438, 'outputAudioMixerGroup')
  i6438.playOnAwake = !!i6439[4]
  i6438.loop = !!i6439[5]
  i6438.time = i6439[6]
  i6438.volume = i6439[7]
  i6438.pitch = i6439[8]
  i6438.enabled = !!i6439[9]
  return i6438
}

Deserializers["EpicToonFX.ETFXLightFade"] = function (request, data, root) {
  var i6440 = root || request.c( 'EpicToonFX.ETFXLightFade' )
  var i6441 = data
  i6440.life = i6441[0]
  i6440.killAfterLife = !!i6441[1]
  return i6440
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Light"] = function (request, data, root) {
  var i6442 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Light' )
  var i6443 = data
  i6442.enabled = !!i6443[0]
  i6442.type = i6443[1]
  i6442.color = new pc.Color(i6443[2], i6443[3], i6443[4], i6443[5])
  i6442.cullingMask = i6443[6]
  i6442.intensity = i6443[7]
  i6442.range = i6443[8]
  i6442.spotAngle = i6443[9]
  i6442.shadows = i6443[10]
  i6442.shadowNormalBias = i6443[11]
  i6442.shadowBias = i6443[12]
  i6442.shadowStrength = i6443[13]
  i6442.shadowResolution = i6443[14]
  i6442.lightmapBakeType = i6443[15]
  i6442.renderMode = i6443[16]
  request.r(i6443[17], i6443[18], 0, i6442, 'cookie')
  i6442.cookieSize = i6443[19]
  return i6442
}

Deserializers["Popup.PopupSystem"] = function (request, data, root) {
  var i6444 = root || request.c( 'Popup.PopupSystem' )
  var i6445 = data
  request.r(i6445[0], i6445[1], 0, i6444, 'popupCamera')
  request.r(i6445[2], i6445[3], 0, i6444, 'bgEffect')
  request.r(i6445[4], i6445[5], 0, i6444, 'backBlocker')
  request.r(i6445[6], i6445[7], 0, i6444, 'rootTransform')
  request.r(i6445[8], i6445[9], 0, i6444, 'addOnTransform')
  var i6447 = i6445[10]
  var i6446 = new (System.Collections.Generic.List$1(Bridge.ns('Popup.PopupSystem+PopupTypePrefabPair')))
  for(var i = 0; i < i6447.length; i += 1) {
    i6446.add(request.d('Popup.PopupSystem+PopupTypePrefabPair', i6447[i + 0]));
  }
  i6444.popupList = i6446
  i6444.testPopup = i6445[11]
  return i6444
}

Deserializers["Popup.PopupSystem+PopupTypePrefabPair"] = function (request, data, root) {
  var i6450 = root || request.c( 'Popup.PopupSystem+PopupTypePrefabPair' )
  var i6451 = data
  i6450.type = i6451[0]
  request.r(i6451[1], i6451[2], 0, i6450, 'prefab')
  return i6450
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Camera"] = function (request, data, root) {
  var i6452 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Camera' )
  var i6453 = data
  i6452.enabled = !!i6453[0]
  i6452.aspect = i6453[1]
  i6452.orthographic = !!i6453[2]
  i6452.orthographicSize = i6453[3]
  i6452.backgroundColor = new pc.Color(i6453[4], i6453[5], i6453[6], i6453[7])
  i6452.nearClipPlane = i6453[8]
  i6452.farClipPlane = i6453[9]
  i6452.fieldOfView = i6453[10]
  i6452.depth = i6453[11]
  i6452.clearFlags = i6453[12]
  i6452.cullingMask = i6453[13]
  i6452.rect = i6453[14]
  request.r(i6453[15], i6453[16], 0, i6452, 'targetTexture')
  i6452.usePhysicalProperties = !!i6453[17]
  i6452.focalLength = i6453[18]
  i6452.sensorSize = new pc.Vec2( i6453[19], i6453[20] )
  i6452.lensShift = new pc.Vec2( i6453[21], i6453[22] )
  i6452.gateFit = i6453[23]
  i6452.commandBufferCount = i6453[24]
  i6452.cameraType = i6453[25]
  return i6452
}

Deserializers["PopupDarkEffect"] = function (request, data, root) {
  var i6454 = root || request.c( 'PopupDarkEffect' )
  var i6455 = data
  request.r(i6455[0], i6455[1], 0, i6454, 'image')
  i6454.enabledColor = new pc.Color(i6455[2], i6455[3], i6455[4], i6455[5])
  i6454.disabledColor = new pc.Color(i6455[6], i6455[7], i6455[8], i6455[9])
  i6454.enabledDuration = i6455[10]
  i6454.disabledDuration = i6455[11]
  return i6454
}

Deserializers["UnityEngine.UI.CanvasScaler"] = function (request, data, root) {
  var i6456 = root || request.c( 'UnityEngine.UI.CanvasScaler' )
  var i6457 = data
  i6456.m_UiScaleMode = i6457[0]
  i6456.m_ReferencePixelsPerUnit = i6457[1]
  i6456.m_ScaleFactor = i6457[2]
  i6456.m_ReferenceResolution = new pc.Vec2( i6457[3], i6457[4] )
  i6456.m_ScreenMatchMode = i6457[5]
  i6456.m_MatchWidthOrHeight = i6457[6]
  i6456.m_PhysicalUnit = i6457[7]
  i6456.m_FallbackScreenDPI = i6457[8]
  i6456.m_DefaultSpriteDPI = i6457[9]
  i6456.m_DynamicPixelsPerUnit = i6457[10]
  i6456.m_PresetInfoIsWorld = !!i6457[11]
  return i6456
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasGroup"] = function (request, data, root) {
  var i6458 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasGroup' )
  var i6459 = data
  i6458.m_Alpha = i6459[0]
  i6458.m_Interactable = !!i6459[1]
  i6458.m_BlocksRaycasts = !!i6459[2]
  i6458.m_IgnoreParentGroups = !!i6459[3]
  i6458.enabled = !!i6459[4]
  return i6458
}

Deserializers["PopupLiteMessage"] = function (request, data, root) {
  var i6460 = root || request.c( 'PopupLiteMessage' )
  var i6461 = data
  request.r(i6461[0], i6461[1], 0, i6460, 'messageText')
  i6460.showDuration = i6461[2]
  i6460.fadeOutDuration = i6461[3]
  i6460.info = request.d('CurrencyInfo', i6461[4], i6460.info)
  i6460.cancelable = !!i6461[5]
  return i6460
}

Deserializers["CurrencyInfo"] = function (request, data, root) {
  var i6462 = root || request.c( 'CurrencyInfo' )
  var i6463 = data
  i6462.showCurrency = !!i6463[0]
  i6462.showSetting = !!i6463[1]
  i6462.showMoreGem = !!i6463[2]
  i6462.showMoreCoin = !!i6463[3]
  return i6462
}

Deserializers["UnityEngine.UI.Shadow"] = function (request, data, root) {
  var i6464 = root || request.c( 'UnityEngine.UI.Shadow' )
  var i6465 = data
  i6464.m_EffectColor = new pc.Color(i6465[0], i6465[1], i6465[2], i6465[3])
  i6464.m_EffectDistance = new pc.Vec2( i6465[4], i6465[5] )
  i6464.m_UseGraphicAlpha = !!i6465[6]
  return i6464
}

Deserializers["PopupBlurEffect"] = function (request, data, root) {
  var i6466 = root || request.c( 'PopupBlurEffect' )
  var i6467 = data
  request.r(i6467[0], i6467[1], 0, i6466, 'image')
  request.r(i6467[2], i6467[3], 0, i6466, 'material')
  i6466.enabledDuration = i6467[4]
  i6466.disabledDuration = i6467[5]
  return i6466
}

Deserializers["Popup.BlockingImage"] = function (request, data, root) {
  var i6468 = root || request.c( 'Popup.BlockingImage' )
  var i6469 = data
  return i6468
}

Deserializers["UnityEngine.UI.RawImage"] = function (request, data, root) {
  var i6470 = root || request.c( 'UnityEngine.UI.RawImage' )
  var i6471 = data
  request.r(i6471[0], i6471[1], 0, i6470, 'm_Texture')
  i6470.m_UVRect = UnityEngine.Rect.MinMaxRect(i6471[2], i6471[3], i6471[4], i6471[5])
  request.r(i6471[6], i6471[7], 0, i6470, 'm_Material')
  i6470.m_Maskable = !!i6471[8]
  i6470.m_Color = new pc.Color(i6471[9], i6471[10], i6471[11], i6471[12])
  i6470.m_RaycastTarget = !!i6471[13]
  i6470.m_RaycastPadding = new pc.Vec4( i6471[14], i6471[15], i6471[16], i6471[17] )
  return i6470
}

Deserializers["PopupSample1"] = function (request, data, root) {
  var i6472 = root || request.c( 'PopupSample1' )
  var i6473 = data
  i6472.info = request.d('CurrencyInfo', i6473[0], i6472.info)
  i6472.cancelable = !!i6473[1]
  return i6472
}

Deserializers["PopupSample2"] = function (request, data, root) {
  var i6474 = root || request.c( 'PopupSample2' )
  var i6475 = data
  i6474.info = request.d('CurrencyInfo', i6475[0], i6474.info)
  i6474.cancelable = !!i6475[1]
  return i6474
}

Deserializers["RestUI"] = function (request, data, root) {
  var i6476 = root || request.c( 'RestUI' )
  var i6477 = data
  request.r(i6477[0], i6477[1], 0, i6476, 'canvas')
  return i6476
}

Deserializers["AudioManager"] = function (request, data, root) {
  var i6478 = root || request.c( 'AudioManager' )
  var i6479 = data
  request.r(i6479[0], i6479[1], 0, i6478, 'audioClipTable')
  request.r(i6479[2], i6479[3], 0, i6478, 'effectsSource')
  request.r(i6479[4], i6479[5], 0, i6478, 'musicSource')
  request.r(i6479[6], i6479[7], 0, i6478, 'effectsSource2')
  return i6478
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.Scene"] = function (request, data, root) {
  var i6480 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.Scene' )
  var i6481 = data
  i6480.name = i6481[0]
  i6480.index = i6481[1]
  i6480.startup = !!i6481[2]
  return i6480
}

Deserializers["UnityEngine.EventSystems.EventSystem"] = function (request, data, root) {
  var i6482 = root || request.c( 'UnityEngine.EventSystems.EventSystem' )
  var i6483 = data
  request.r(i6483[0], i6483[1], 0, i6482, 'm_FirstSelected')
  i6482.m_sendNavigationEvents = !!i6483[2]
  i6482.m_DragThreshold = i6483[3]
  return i6482
}

Deserializers["UnityEngine.EventSystems.StandaloneInputModule"] = function (request, data, root) {
  var i6484 = root || request.c( 'UnityEngine.EventSystems.StandaloneInputModule' )
  var i6485 = data
  i6484.m_HorizontalAxis = i6485[0]
  i6484.m_VerticalAxis = i6485[1]
  i6484.m_SubmitButton = i6485[2]
  i6484.m_CancelButton = i6485[3]
  i6484.m_InputActionsPerSecond = i6485[4]
  i6484.m_RepeatDelay = i6485[5]
  i6484.m_ForceModuleActive = !!i6485[6]
  i6484.m_SendPointerHoverToParent = !!i6485[7]
  return i6484
}

Deserializers["PlayerDataPreview"] = function (request, data, root) {
  var i6486 = root || request.c( 'PlayerDataPreview' )
  var i6487 = data
  i6486.playerData = request.d('PlayerData', i6487[0], i6486.playerData)
  i6486.level = i6487[1]
  return i6486
}

Deserializers["PlayerData"] = function (request, data, root) {
  var i6488 = root || request.c( 'PlayerData' )
  var i6489 = data
  i6488.languageType = i6489[0]
  i6488.localFirstActiveTime = i6489[1]
  i6488.localLastActiveTime = i6489[2]
  i6488.lastHeartRecoveryTime = i6489[3]
  i6488.lastClickGetCoinDailyShop = i6489[4]
  i6488.lastClickGetCoinDailyReward = i6489[5]
  i6488.timeToNextHeart = i6489[6]
  i6488.enterGameTimeCount = i6489[7]
  i6488.coinCount = i6489[8]
  i6488.gemCount = i6489[9]
  i6488.curHeart = i6489[10]
  i6488.maxHeart = i6489[11]
  i6488.numOfRemoveMatch3Bts = i6489[12]
  i6488.numOfSwapBts = i6489[13]
  i6488.numOfFreezeTimeBts = i6489[14]
  i6488.numOfBreakIceBts = i6489[15]
  i6488.timeToAddHeart = i6489[16]
  i6488.noAds = !!i6489[17]
  i6488.vip = !!i6489[18]
  i6488.removeAds1dExpiredTime = i6489[19]
  i6488.namePlayer = i6489[20]
  i6488.avatarPLayer = i6489[21]
  i6488.level = i6489[22]
  i6488.fakeIndexLevel = i6489[23]
  i6488.hasInfiniteHearts = !!i6489[24]
  i6488.infiniteHeartsExpireTime = i6489[25]
  i6488.numSkipAds = i6489[26]
  i6488.curPiggyBankCoin = i6489[27]
  i6488.maxPiggyBankCoin = i6489[28]
  i6488.coinTier1PiggyBank = i6489[29]
  i6488.lastClaimedRewardId = i6489[30]
  i6488.checkGetFreeCoin = !!i6489[31]
  i6488.currentDailyBonusDay = i6489[32]
  i6488.lastReceiveDailyBonusTime = i6489[33]
  var i6491 = i6489[34]
  var i6490 = new (System.Collections.Generic.List$1(Bridge.ns('System.Int32')))
  for(var i = 0; i < i6491.length; i += 1) {
    i6490.add(i6491[i + 0]);
  }
  i6488.coinShop = i6490
  var i6493 = i6489[35]
  var i6492 = new (System.Collections.Generic.List$1(Bridge.ns('DailyRewardPlayerState')))
  for(var i = 0; i < i6493.length; i += 1) {
    i6492.add(request.d('DailyRewardPlayerState', i6493[i + 0]));
  }
  i6488.dailyRewardStates = i6492
  i6488.gameData = request.d('GameData', i6489[36], i6488.gameData)
  i6488.tempData = request.d('TempData', i6489[37], i6488.tempData)
  return i6488
}

Deserializers["DailyRewardPlayerState"] = function (request, data, root) {
  var i6496 = root || request.c( 'DailyRewardPlayerState' )
  var i6497 = data
  i6496.rewardId = i6497[0]
  i6496.state = i6497[1]
  i6496.claimDate = request.d('System.DateTime', i6497[2], i6496.claimDate)
  return i6496
}

Deserializers["GameData"] = function (request, data, root) {
  var i6498 = root || request.c( 'GameData' )
  var i6499 = data
  i6498.musicState = !!i6499[0]
  i6498.soundState = !!i6499[1]
  i6498.vibrateState = !!i6499[2]
  return i6498
}

Deserializers["TempData"] = function (request, data, root) {
  var i6500 = root || request.c( 'TempData' )
  var i6501 = data
  i6500.rewardedVideoCount = i6501[0]
  i6500.lastTimeBBButonShowAd = i6501[1]
  i6500.winLevelCount = i6501[2]
  i6500.loseLevelCount = i6501[3]
  i6500.earnedGemCount = i6501[4]
  i6500.push_earnedGemCount_event = !!i6501[5]
  i6500.spentIAP = i6501[6]
  i6500.push_spentIAP_event = !!i6501[7]
  i6500.push_retention_day7 = !!i6501[8]
  i6500.push_retention_day5 = !!i6501[9]
  i6500.push_retention_day3 = !!i6501[10]
  i6500.push_firstIAP_event = !!i6501[11]
  return i6500
}

Deserializers["UIManager"] = function (request, data, root) {
  var i6502 = root || request.c( 'UIManager' )
  var i6503 = data
  var i6505 = i6503[0]
  var i6504 = []
  for(var i = 0; i < i6505.length; i += 2) {
  request.r(i6505[i + 0], i6505[i + 1], 2, i6504, '')
  }
  i6502.screens = i6504
  request.r(i6503[1], i6503[2], 0, i6502, 'canvas')
  request.r(i6503[3], i6503[4], 0, i6502, 'camUI')
  request.r(i6503[5], i6503[6], 0, i6502, 'transition')
  request.r(i6503[7], i6503[8], 0, i6502, 'popUpLose')
  request.r(i6503[9], i6503[10], 0, i6502, 'popUpWin')
  return i6502
}

Deserializers["SafeArea"] = function (request, data, root) {
  var i6508 = root || request.c( 'SafeArea' )
  var i6509 = data
  return i6508
}

Deserializers["PlayScreen"] = function (request, data, root) {
  var i6510 = root || request.c( 'PlayScreen' )
  var i6511 = data
  request.r(i6511[0], i6511[1], 0, i6510, 'curLevelCtrl')
  request.r(i6511[2], i6511[3], 0, i6510, 'processSlide')
  request.r(i6511[4], i6511[5], 0, i6510, 'processSliderBooster')
  request.r(i6511[6], i6511[7], 0, i6510, 'timerText')
  request.r(i6511[8], i6511[9], 0, i6510, 'levelText')
  request.r(i6511[10], i6511[11], 0, i6510, 'titleFreeBlock')
  request.r(i6511[12], i6511[13], 0, i6510, 'titleFillBlock')
  request.r(i6511[14], i6511[15], 0, i6510, 'textLv')
  request.r(i6511[16], i6511[17], 0, i6510, 'timerTextTMP')
  request.r(i6511[18], i6511[19], 0, i6510, 'settingBtn')
  request.r(i6511[20], i6511[21], 0, i6510, 'panelDark')
  request.r(i6511[22], i6511[23], 0, i6510, 'vfxFreezeScreen')
  request.r(i6511[24], i6511[25], 0, i6510, 'vfxLimitedTimeWarning')
  request.r(i6511[26], i6511[27], 0, i6510, 'animSuggest')
  i6510.revive = i6511[28]
  i6510.timeLimitLv = i6511[29]
  i6510.isCompletedBooster = !!i6511[30]
  i6510.isFreezeTime = !!i6511[31]
  i6510.hackBooster = !!i6511[32]
  i6510.isShowing = !!i6511[33]
  return i6510
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.MeshFilter"] = function (request, data, root) {
  var i6512 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.MeshFilter' )
  var i6513 = data
  request.r(i6513[0], i6513[1], 0, i6512, 'sharedMesh')
  return i6512
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.MeshRenderer"] = function (request, data, root) {
  var i6514 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.MeshRenderer' )
  var i6515 = data
  request.r(i6515[0], i6515[1], 0, i6514, 'additionalVertexStreams')
  i6514.enabled = !!i6515[2]
  request.r(i6515[3], i6515[4], 0, i6514, 'sharedMaterial')
  var i6517 = i6515[5]
  var i6516 = []
  for(var i = 0; i < i6517.length; i += 2) {
  request.r(i6517[i + 0], i6517[i + 1], 2, i6516, '')
  }
  i6514.sharedMaterials = i6516
  i6514.receiveShadows = !!i6515[6]
  i6514.shadowCastingMode = i6515[7]
  i6514.sortingLayerID = i6515[8]
  i6514.sortingOrder = i6515[9]
  i6514.lightmapIndex = i6515[10]
  i6514.lightmapSceneIndex = i6515[11]
  i6514.lightmapScaleOffset = new pc.Vec4( i6515[12], i6515[13], i6515[14], i6515[15] )
  i6514.lightProbeUsage = i6515[16]
  i6514.reflectionProbeUsage = i6515[17]
  return i6514
}

Deserializers["Spine.Unity.SkeletonAnimation"] = function (request, data, root) {
  var i6518 = root || request.c( 'Spine.Unity.SkeletonAnimation' )
  var i6519 = data
  i6518.loop = !!i6519[0]
  i6518.timeScale = i6519[1]
  request.r(i6519[2], i6519[3], 0, i6518, 'skeletonDataAsset')
  i6518.initialSkinName = i6519[4]
  i6518.fixPrefabOverrideViaMeshFilter = i6519[5]
  i6518.initialFlipX = !!i6519[6]
  i6518.initialFlipY = !!i6519[7]
  i6518.updateWhenInvisible = i6519[8]
  i6518.zSpacing = i6519[9]
  i6518.useClipping = !!i6519[10]
  i6518.immutableTriangles = !!i6519[11]
  i6518.pmaVertexColors = !!i6519[12]
  i6518.clearStateOnDisable = !!i6519[13]
  i6518.tintBlack = !!i6519[14]
  i6518.singleSubmesh = !!i6519[15]
  i6518.fixDrawOrder = !!i6519[16]
  i6518.addNormals = !!i6519[17]
  i6518.calculateTangents = !!i6519[18]
  i6518.maskInteraction = i6519[19]
  i6518.maskMaterials = request.d('Spine.Unity.SkeletonRenderer+SpriteMaskInteractionMaterials', i6519[20], i6518.maskMaterials)
  i6518.disableRenderingOnOverride = !!i6519[21]
  i6518.updateTiming = i6519[22]
  i6518.unscaledTime = !!i6519[23]
  i6518._animationName = i6519[24]
  var i6521 = i6519[25]
  var i6520 = []
  for(var i = 0; i < i6521.length; i += 1) {
    i6520.push( i6521[i + 0] );
  }
  i6518.separatorSlotNames = i6520
  i6518.physicsPositionInheritanceFactor = new pc.Vec2( i6519[26], i6519[27] )
  i6518.physicsRotationInheritanceFactor = i6519[28]
  request.r(i6519[29], i6519[30], 0, i6518, 'physicsMovementRelativeTo')
  return i6518
}

Deserializers["Spine.Unity.SkeletonRenderer+SpriteMaskInteractionMaterials"] = function (request, data, root) {
  var i6522 = root || request.c( 'Spine.Unity.SkeletonRenderer+SpriteMaskInteractionMaterials' )
  var i6523 = data
  var i6525 = i6523[0]
  var i6524 = []
  for(var i = 0; i < i6525.length; i += 2) {
  request.r(i6525[i + 0], i6525[i + 1], 2, i6524, '')
  }
  i6522.materialsMaskDisabled = i6524
  var i6527 = i6523[1]
  var i6526 = []
  for(var i = 0; i < i6527.length; i += 2) {
  request.r(i6527[i + 0], i6527[i + 1], 2, i6526, '')
  }
  i6522.materialsInsideMask = i6526
  var i6529 = i6523[2]
  var i6528 = []
  for(var i = 0; i < i6529.length; i += 2) {
  request.r(i6529[i + 0], i6529[i + 1], 2, i6528, '')
  }
  i6522.materialsOutsideMask = i6528
  return i6522
}

Deserializers["LevelCtr"] = function (request, data, root) {
  var i6532 = root || request.c( 'LevelCtr' )
  var i6533 = data
  request.r(i6533[0], i6533[1], 0, i6532, 'grillPrefab')
  request.r(i6533[2], i6533[3], 0, i6532, 'grillPrefab1')
  request.r(i6533[4], i6533[5], 0, i6532, 'shipperPrefab')
  request.r(i6533[6], i6533[7], 0, i6532, 'curShipper')
  request.r(i6533[8], i6533[9], 0, i6532, 'posSpawnShipper')
  request.r(i6533[10], i6533[11], 0, i6532, 'posAppear')
  request.r(i6533[12], i6533[13], 0, i6532, 'posDriveTo')
  request.r(i6533[14], i6533[15], 0, i6532, 'posDriveAway')
  var i6535 = i6533[16]
  var i6534 = new (System.Collections.Generic.List$1(Bridge.ns('PosGrillAtLv')))
  for(var i = 0; i < i6535.length; i += 1) {
    i6534.add(request.d('PosGrillAtLv', i6535[i + 0]));
  }
  i6532.posGrills = i6534
  var i6537 = i6533[17]
  var i6536 = new (System.Collections.Generic.List$1(Bridge.ns('Grill')))
  for(var i = 0; i < i6537.length; i += 2) {
  request.r(i6537[i + 0], i6537[i + 1], 1, i6536, '')
  }
  i6532.grills = i6536
  var i6539 = i6533[18]
  var i6538 = new (System.Collections.Generic.List$1(Bridge.ns('Skewer')))
  for(var i = 0; i < i6539.length; i += 2) {
  request.r(i6539[i + 0], i6539[i + 1], 1, i6538, '')
  }
  i6532.totalActiveSkewer = i6538
  var i6541 = i6533[19]
  var i6540 = new (System.Collections.Generic.List$1(Bridge.ns('Skewer')))
  for(var i = 0; i < i6541.length; i += 2) {
  request.r(i6541[i + 0], i6541[i + 1], 1, i6540, '')
  }
  i6532.onGrillSkewers = i6540
  var i6543 = i6533[20]
  var i6542 = new (System.Collections.Generic.List$1(Bridge.ns('Skewer')))
  for(var i = 0; i < i6543.length; i += 2) {
  request.r(i6543[i + 0], i6543[i + 1], 1, i6542, '')
  }
  i6532.onPlateSkewers = i6542
  var i6545 = i6533[21]
  var i6544 = new (System.Collections.Generic.List$1(Bridge.ns('Skewer')))
  for(var i = 0; i < i6545.length; i += 2) {
  request.r(i6545[i + 0], i6545[i + 1], 1, i6544, '')
  }
  i6532.onFistPlatesSkewers = i6544
  request.r(i6533[22], i6533[23], 0, i6532, 'plateCompletedPrefab')
  request.r(i6533[24], i6533[25], 0, i6532, 'posPlateWinAppear')
  request.r(i6533[26], i6533[27], 0, i6532, 'posPlateWinOut')
  i6532.easeCompletedSkewerMove = new pc.AnimationCurve( { keys_flow: i6533[28] } )
  i6532.numOfSkewer = i6533[29]
  i6532.numOfCompletedSkewer = i6533[30]
  i6532.isFinishInit = !!i6533[31]
  i6532.isHandlingBooster = !!i6533[32]
  i6532.isFinishLv = !!i6533[33]
  i6532.levelDatas = request.d('LevelData', i6533[34], i6532.levelDatas)
  i6532.orderShipper = i6533[35]
  i6532.doneOrders = i6533[36]
  i6532.stepShipper = i6533[37]
  i6532.isSuggestting = !!i6533[38]
  var i6547 = i6533[39]
  var i6546 = new (System.Collections.Generic.List$1(Bridge.ns('Skewer')))
  for(var i = 0; i < i6547.length; i += 2) {
  request.r(i6547[i + 0], i6547[i + 1], 1, i6546, '')
  }
  i6532.suggestSkewers = i6546
  request.r(i6533[40], i6533[41], 0, i6532, 'darkPanel')
  request.r(i6533[42], i6533[43], 0, i6532, 'animRemoveIce')
  request.r(i6533[44], i6533[45], 0, i6532, 'boosterCtr')
  var i6549 = i6533[46]
  var i6548 = new (System.Collections.Generic.List$1(Bridge.ns('Skewer')))
  for(var i = 0; i < i6549.length; i += 2) {
  request.r(i6549[i + 0], i6549[i + 1], 1, i6548, '')
  }
  i6532.hightLightSkewers = i6548
  request.r(i6533[47], i6533[48], 0, i6532, 'choosenSkewer')
  request.r(i6533[49], i6533[50], 0, i6532, 'animHand')
  request.r(i6533[51], i6533[52], 0, i6532, 'parentGrill')
  request.r(i6533[53], i6533[54], 0, i6532, 'curSkewerSwapMoving')
  i6532.isChoosingSkewerMoving = !!i6533[55]
  request.r(i6533[56], i6533[57], 0, i6532, 'comboVfx')
  i6532.maxCombo = i6533[58]
  i6532.countMatch = i6533[59]
  request.r(i6533[60], i6533[61], 0, i6532, 'coinPrefab')
  request.r(i6533[62], i6533[63], 0, i6532, 'currOrder')
  request.r(i6533[64], i6533[65], 0, i6532, 'UITransform')
  request.r(i6533[66], i6533[67], 0, i6532, 'shipperParent')
  var i6551 = i6533[68]
  var i6550 = new (System.Collections.Generic.List$1(Bridge.ns('PlateCompleted')))
  for(var i = 0; i < i6551.length; i += 2) {
  request.r(i6551[i + 0], i6551[i + 1], 1, i6550, '')
  }
  i6532.plateList = i6550
  i6532.typeSkewerCompleted = i6533[69]
  i6532.hasClick = !!i6533[70]
  request.r(i6533[71], i6533[72], 0, i6532, 'animSwap1')
  request.r(i6533[73], i6533[74], 0, i6532, 'animSwap2')
  request.r(i6533[75], i6533[76], 0, i6532, 'prefaVfxSwap')
  request.r(i6533[77], i6533[78], 0, i6532, 'holderVfx')
  request.r(i6533[79], i6533[80], 0, i6532, 'effectShockWave')
  return i6532
}

Deserializers["PosGrillAtLv"] = function (request, data, root) {
  var i6554 = root || request.c( 'PosGrillAtLv' )
  var i6555 = data
  i6554.rowIndex = i6555[0]
  i6554.colIndex = i6555[1]
  request.r(i6555[2], i6555[3], 0, i6554, 'pos')
  return i6554
}

Deserializers["LevelData"] = function (request, data, root) {
  var i6558 = root || request.c( 'LevelData' )
  var i6559 = data
  i6558.levelID = i6559[0]
  i6558.diff = i6559[1]
  i6558.time = i6559[2]
  i6558.order = i6559[3]
  i6558.width = i6559[4]
  i6558.height = i6559[5]
  var i6561 = i6559[6]
  var i6560 = new (System.Collections.Generic.List$1(Bridge.ns('System.Int32')))
  for(var i = 0; i < i6561.length; i += 1) {
    i6560.add(i6561[i + 0]);
  }
  i6558.skewerDataType = i6560
  var i6563 = i6559[7]
  var i6562 = new (System.Collections.Generic.List$1(Bridge.ns('GrillData')))
  for(var i = 0; i < i6563.length; i += 1) {
    i6562.add(request.d('GrillData', i6563[i + 0]));
  }
  i6558.grills = i6562
  return i6558
}

Deserializers["Tutorial"] = function (request, data, root) {
  var i6568 = root || request.c( 'Tutorial' )
  var i6569 = data
  request.r(i6569[0], i6569[1], 0, i6568, 'startGrill')
  request.r(i6569[2], i6569[3], 0, i6568, 'endGrill')
  i6568.indexGrillStart = i6569[4]
  i6568.indexGrillEnd = i6569[5]
  request.r(i6569[6], i6569[7], 0, i6568, 'hand')
  request.r(i6569[8], i6569[9], 0, i6568, 'title')
  request.r(i6569[10], i6569[11], 0, i6568, 'levelCtr')
  i6568.moveTime = i6569[12]
  i6568.fadeTime = i6569[13]
  return i6568
}

Deserializers["CoinManager"] = function (request, data, root) {
  var i6570 = root || request.c( 'CoinManager' )
  var i6571 = data
  request.r(i6571[0], i6571[1], 0, i6570, 'textCoin')
  request.r(i6571[2], i6571[3], 0, i6570, 'coinBag')
  request.r(i6571[4], i6571[5], 0, i6570, 'coinPrefab')
  request.r(i6571[6], i6571[7], 0, i6570, 'textFloatPrefab')
  return i6570
}

Deserializers["PopUp"] = function (request, data, root) {
  var i6572 = root || request.c( 'PopUp' )
  var i6573 = data
  request.r(i6573[0], i6573[1], 0, i6572, 'button')
  return i6572
}

Deserializers["LevelDataCtrl"] = function (request, data, root) {
  var i6574 = root || request.c( 'LevelDataCtrl' )
  var i6575 = data
  i6574.levelDatas = request.d('LevelDatas', i6575[0], i6574.levelDatas)
  i6574.curLevel = request.d('LevelData', i6575[1], i6574.curLevel)
  i6574._currentLevelIDToLoad = i6575[2]
  return i6574
}

Deserializers["LevelDatas"] = function (request, data, root) {
  var i6576 = root || request.c( 'LevelDatas' )
  var i6577 = data
  var i6579 = i6577[0]
  var i6578 = new (System.Collections.Generic.List$1(Bridge.ns('LevelData')))
  for(var i = 0; i < i6579.length; i += 1) {
    i6578.add(request.d('LevelData', i6579[i + 0]));
  }
  i6576.levelDatas = i6578
  return i6576
}

Deserializers["GameManager"] = function (request, data, root) {
  var i6582 = root || request.c( 'GameManager' )
  var i6583 = data
  request.r(i6583[0], i6583[1], 0, i6582, 'uiManager')
  i6582.level = i6583[2]
  return i6582
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings"] = function (request, data, root) {
  var i6584 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings' )
  var i6585 = data
  i6584.ambientIntensity = i6585[0]
  i6584.reflectionIntensity = i6585[1]
  i6584.ambientMode = i6585[2]
  i6584.ambientLight = new pc.Color(i6585[3], i6585[4], i6585[5], i6585[6])
  i6584.ambientSkyColor = new pc.Color(i6585[7], i6585[8], i6585[9], i6585[10])
  i6584.ambientGroundColor = new pc.Color(i6585[11], i6585[12], i6585[13], i6585[14])
  i6584.ambientEquatorColor = new pc.Color(i6585[15], i6585[16], i6585[17], i6585[18])
  i6584.fogColor = new pc.Color(i6585[19], i6585[20], i6585[21], i6585[22])
  i6584.fogEndDistance = i6585[23]
  i6584.fogStartDistance = i6585[24]
  i6584.fogDensity = i6585[25]
  i6584.fog = !!i6585[26]
  request.r(i6585[27], i6585[28], 0, i6584, 'skybox')
  i6584.fogMode = i6585[29]
  var i6587 = i6585[30]
  var i6586 = []
  for(var i = 0; i < i6587.length; i += 1) {
    i6586.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap', i6587[i + 0]) );
  }
  i6584.lightmaps = i6586
  i6584.lightProbes = request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes', i6585[31], i6584.lightProbes)
  i6584.lightmapsMode = i6585[32]
  i6584.mixedBakeMode = i6585[33]
  i6584.environmentLightingMode = i6585[34]
  i6584.ambientProbe = new pc.SphericalHarmonicsL2(i6585[35])
  i6584.referenceAmbientProbe = new pc.SphericalHarmonicsL2(i6585[36])
  i6584.useReferenceAmbientProbe = !!i6585[37]
  request.r(i6585[38], i6585[39], 0, i6584, 'customReflection')
  request.r(i6585[40], i6585[41], 0, i6584, 'defaultReflection')
  i6584.defaultReflectionMode = i6585[42]
  i6584.defaultReflectionResolution = i6585[43]
  i6584.sunLightObjectId = i6585[44]
  i6584.pixelLightCount = i6585[45]
  i6584.defaultReflectionHDR = !!i6585[46]
  i6584.hasLightDataAsset = !!i6585[47]
  i6584.hasManualGenerate = !!i6585[48]
  return i6584
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap"] = function (request, data, root) {
  var i6590 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap' )
  var i6591 = data
  request.r(i6591[0], i6591[1], 0, i6590, 'lightmapColor')
  request.r(i6591[2], i6591[3], 0, i6590, 'lightmapDirection')
  return i6590
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes"] = function (request, data, root) {
  var i6592 = root || new UnityEngine.LightProbes()
  var i6593 = data
  return i6592
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader"] = function (request, data, root) {
  var i6600 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader' )
  var i6601 = data
  var i6603 = i6601[0]
  var i6602 = new (System.Collections.Generic.List$1(Bridge.ns('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError')))
  for(var i = 0; i < i6603.length; i += 1) {
    i6602.add(request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError', i6603[i + 0]));
  }
  i6600.ShaderCompilationErrors = i6602
  i6600.name = i6601[1]
  i6600.guid = i6601[2]
  var i6605 = i6601[3]
  var i6604 = []
  for(var i = 0; i < i6605.length; i += 1) {
    i6604.push( i6605[i + 0] );
  }
  i6600.shaderDefinedKeywords = i6604
  var i6607 = i6601[4]
  var i6606 = []
  for(var i = 0; i < i6607.length; i += 1) {
    i6606.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass', i6607[i + 0]) );
  }
  i6600.passes = i6606
  var i6609 = i6601[5]
  var i6608 = []
  for(var i = 0; i < i6609.length; i += 1) {
    i6608.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass', i6609[i + 0]) );
  }
  i6600.usePasses = i6608
  var i6611 = i6601[6]
  var i6610 = []
  for(var i = 0; i < i6611.length; i += 1) {
    i6610.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue', i6611[i + 0]) );
  }
  i6600.defaultParameterValues = i6610
  request.r(i6601[7], i6601[8], 0, i6600, 'unityFallbackShader')
  i6600.readDepth = !!i6601[9]
  i6600.isCreatedByShaderGraph = !!i6601[10]
  i6600.compiled = !!i6601[11]
  return i6600
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError"] = function (request, data, root) {
  var i6614 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError' )
  var i6615 = data
  i6614.shaderName = i6615[0]
  i6614.errorMessage = i6615[1]
  return i6614
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass"] = function (request, data, root) {
  var i6618 = root || new pc.UnityShaderPass()
  var i6619 = data
  i6618.id = i6619[0]
  i6618.subShaderIndex = i6619[1]
  i6618.name = i6619[2]
  i6618.passType = i6619[3]
  i6618.grabPassTextureName = i6619[4]
  i6618.usePass = !!i6619[5]
  i6618.zTest = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i6619[6], i6618.zTest)
  i6618.zWrite = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i6619[7], i6618.zWrite)
  i6618.culling = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i6619[8], i6618.culling)
  i6618.blending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i6619[9], i6618.blending)
  i6618.alphaBlending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i6619[10], i6618.alphaBlending)
  i6618.colorWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i6619[11], i6618.colorWriteMask)
  i6618.offsetUnits = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i6619[12], i6618.offsetUnits)
  i6618.offsetFactor = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i6619[13], i6618.offsetFactor)
  i6618.stencilRef = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i6619[14], i6618.stencilRef)
  i6618.stencilReadMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i6619[15], i6618.stencilReadMask)
  i6618.stencilWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i6619[16], i6618.stencilWriteMask)
  i6618.stencilOp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i6619[17], i6618.stencilOp)
  i6618.stencilOpFront = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i6619[18], i6618.stencilOpFront)
  i6618.stencilOpBack = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i6619[19], i6618.stencilOpBack)
  var i6621 = i6619[20]
  var i6620 = []
  for(var i = 0; i < i6621.length; i += 1) {
    i6620.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag', i6621[i + 0]) );
  }
  i6618.tags = i6620
  var i6623 = i6619[21]
  var i6622 = []
  for(var i = 0; i < i6623.length; i += 1) {
    i6622.push( i6623[i + 0] );
  }
  i6618.passDefinedKeywords = i6622
  var i6625 = i6619[22]
  var i6624 = []
  for(var i = 0; i < i6625.length; i += 1) {
    i6624.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup', i6625[i + 0]) );
  }
  i6618.passDefinedKeywordGroups = i6624
  var i6627 = i6619[23]
  var i6626 = []
  for(var i = 0; i < i6627.length; i += 1) {
    i6626.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i6627[i + 0]) );
  }
  i6618.variants = i6626
  var i6629 = i6619[24]
  var i6628 = []
  for(var i = 0; i < i6629.length; i += 1) {
    i6628.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i6629[i + 0]) );
  }
  i6618.excludedVariants = i6628
  i6618.hasDepthReader = !!i6619[25]
  return i6618
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value"] = function (request, data, root) {
  var i6630 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value' )
  var i6631 = data
  i6630.val = i6631[0]
  i6630.name = i6631[1]
  return i6630
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending"] = function (request, data, root) {
  var i6632 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending' )
  var i6633 = data
  i6632.src = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i6633[0], i6632.src)
  i6632.dst = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i6633[1], i6632.dst)
  i6632.op = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i6633[2], i6632.op)
  return i6632
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp"] = function (request, data, root) {
  var i6634 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp' )
  var i6635 = data
  i6634.pass = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i6635[0], i6634.pass)
  i6634.fail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i6635[1], i6634.fail)
  i6634.zFail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i6635[2], i6634.zFail)
  i6634.comp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i6635[3], i6634.comp)
  return i6634
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag"] = function (request, data, root) {
  var i6638 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag' )
  var i6639 = data
  i6638.name = i6639[0]
  i6638.value = i6639[1]
  return i6638
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup"] = function (request, data, root) {
  var i6642 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup' )
  var i6643 = data
  var i6645 = i6643[0]
  var i6644 = []
  for(var i = 0; i < i6645.length; i += 1) {
    i6644.push( i6645[i + 0] );
  }
  i6642.keywords = i6644
  i6642.hasDiscard = !!i6643[1]
  return i6642
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant"] = function (request, data, root) {
  var i6648 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant' )
  var i6649 = data
  i6648.passId = i6649[0]
  i6648.subShaderIndex = i6649[1]
  var i6651 = i6649[2]
  var i6650 = []
  for(var i = 0; i < i6651.length; i += 1) {
    i6650.push( i6651[i + 0] );
  }
  i6648.keywords = i6650
  i6648.vertexProgram = i6649[3]
  i6648.fragmentProgram = i6649[4]
  i6648.exportedForWebGl2 = !!i6649[5]
  i6648.readDepth = !!i6649[6]
  return i6648
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass"] = function (request, data, root) {
  var i6654 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass' )
  var i6655 = data
  request.r(i6655[0], i6655[1], 0, i6654, 'shader')
  i6654.pass = i6655[2]
  return i6654
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue"] = function (request, data, root) {
  var i6658 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue' )
  var i6659 = data
  i6658.name = i6659[0]
  i6658.type = i6659[1]
  i6658.value = new pc.Vec4( i6659[2], i6659[3], i6659[4], i6659[5] )
  i6658.textureValue = i6659[6]
  i6658.shaderPropertyFlag = i6659[7]
  return i6658
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Sprite"] = function (request, data, root) {
  var i6660 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Sprite' )
  var i6661 = data
  i6660.name = i6661[0]
  request.r(i6661[1], i6661[2], 0, i6660, 'texture')
  i6660.aabb = i6661[3]
  i6660.vertices = i6661[4]
  i6660.triangles = i6661[5]
  i6660.textureRect = UnityEngine.Rect.MinMaxRect(i6661[6], i6661[7], i6661[8], i6661[9])
  i6660.packedRect = UnityEngine.Rect.MinMaxRect(i6661[10], i6661[11], i6661[12], i6661[13])
  i6660.border = new pc.Vec4( i6661[14], i6661[15], i6661[16], i6661[17] )
  i6660.transparency = i6661[18]
  i6660.bounds = i6661[19]
  i6660.pixelsPerUnit = i6661[20]
  i6660.textureWidth = i6661[21]
  i6660.textureHeight = i6661[22]
  i6660.nativeSize = new pc.Vec2( i6661[23], i6661[24] )
  i6660.pivot = new pc.Vec2( i6661[25], i6661[26] )
  i6660.textureRectOffset = new pc.Vec2( i6661[27], i6661[28] )
  return i6660
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.AudioClip"] = function (request, data, root) {
  var i6662 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.AudioClip' )
  var i6663 = data
  i6662.name = i6663[0]
  return i6662
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip"] = function (request, data, root) {
  var i6664 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip' )
  var i6665 = data
  i6664.name = i6665[0]
  i6664.wrapMode = i6665[1]
  i6664.isLooping = !!i6665[2]
  i6664.length = i6665[3]
  var i6667 = i6665[4]
  var i6666 = []
  for(var i = 0; i < i6667.length; i += 1) {
    i6666.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve', i6667[i + 0]) );
  }
  i6664.curves = i6666
  var i6669 = i6665[5]
  var i6668 = []
  for(var i = 0; i < i6669.length; i += 1) {
    i6668.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent', i6669[i + 0]) );
  }
  i6664.events = i6668
  i6664.halfPrecision = !!i6665[6]
  i6664._frameRate = i6665[7]
  i6664.localBounds = request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds', i6665[8], i6664.localBounds)
  i6664.hasMuscleCurves = !!i6665[9]
  var i6671 = i6665[10]
  var i6670 = []
  for(var i = 0; i < i6671.length; i += 1) {
    i6670.push( i6671[i + 0] );
  }
  i6664.clipMuscleConstant = i6670
  i6664.clipBindingConstant = request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant', i6665[11], i6664.clipBindingConstant)
  return i6664
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve"] = function (request, data, root) {
  var i6674 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve' )
  var i6675 = data
  i6674.path = i6675[0]
  i6674.hash = i6675[1]
  i6674.componentType = i6675[2]
  i6674.property = i6675[3]
  i6674.keys = i6675[4]
  var i6677 = i6675[5]
  var i6676 = []
  for(var i = 0; i < i6677.length; i += 1) {
    i6676.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey', i6677[i + 0]) );
  }
  i6674.objectReferenceKeys = i6676
  return i6674
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey"] = function (request, data, root) {
  var i6680 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey' )
  var i6681 = data
  i6680.time = i6681[0]
  request.r(i6681[1], i6681[2], 0, i6680, 'value')
  return i6680
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent"] = function (request, data, root) {
  var i6684 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent' )
  var i6685 = data
  i6684.functionName = i6685[0]
  i6684.floatParameter = i6685[1]
  i6684.intParameter = i6685[2]
  i6684.stringParameter = i6685[3]
  request.r(i6685[4], i6685[5], 0, i6684, 'objectReferenceParameter')
  i6684.time = i6685[6]
  return i6684
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds"] = function (request, data, root) {
  var i6686 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds' )
  var i6687 = data
  i6686.center = new pc.Vec3( i6687[0], i6687[1], i6687[2] )
  i6686.extends = new pc.Vec3( i6687[3], i6687[4], i6687[5] )
  return i6686
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant"] = function (request, data, root) {
  var i6690 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant' )
  var i6691 = data
  var i6693 = i6691[0]
  var i6692 = []
  for(var i = 0; i < i6693.length; i += 1) {
    i6692.push( i6693[i + 0] );
  }
  i6690.genericBindings = i6692
  var i6695 = i6691[1]
  var i6694 = []
  for(var i = 0; i < i6695.length; i += 1) {
    i6694.push( i6695[i + 0] );
  }
  i6690.pptrCurveMapping = i6694
  return i6690
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font"] = function (request, data, root) {
  var i6696 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font' )
  var i6697 = data
  i6696.name = i6697[0]
  i6696.ascent = i6697[1]
  i6696.originalLineHeight = i6697[2]
  i6696.fontSize = i6697[3]
  var i6699 = i6697[4]
  var i6698 = []
  for(var i = 0; i < i6699.length; i += 1) {
    i6698.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo', i6699[i + 0]) );
  }
  i6696.characterInfo = i6698
  request.r(i6697[5], i6697[6], 0, i6696, 'texture')
  i6696.originalFontSize = i6697[7]
  return i6696
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo"] = function (request, data, root) {
  var i6702 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo' )
  var i6703 = data
  i6702.index = i6703[0]
  i6702.advance = i6703[1]
  i6702.bearing = i6703[2]
  i6702.glyphWidth = i6703[3]
  i6702.glyphHeight = i6703[4]
  i6702.minX = i6703[5]
  i6702.maxX = i6703[6]
  i6702.minY = i6703[7]
  i6702.maxY = i6703[8]
  i6702.uvBottomLeftX = i6703[9]
  i6702.uvBottomLeftY = i6703[10]
  i6702.uvBottomRightX = i6703[11]
  i6702.uvBottomRightY = i6703[12]
  i6702.uvTopLeftX = i6703[13]
  i6702.uvTopLeftY = i6703[14]
  i6702.uvTopRightX = i6703[15]
  i6702.uvTopRightY = i6703[16]
  return i6702
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorController"] = function (request, data, root) {
  var i6704 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorController' )
  var i6705 = data
  i6704.name = i6705[0]
  var i6707 = i6705[1]
  var i6706 = []
  for(var i = 0; i < i6707.length; i += 1) {
    i6706.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer', i6707[i + 0]) );
  }
  i6704.layers = i6706
  var i6709 = i6705[2]
  var i6708 = []
  for(var i = 0; i < i6709.length; i += 1) {
    i6708.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter', i6709[i + 0]) );
  }
  i6704.parameters = i6708
  i6704.animationClips = i6705[3]
  i6704.avatarUnsupported = i6705[4]
  return i6704
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer"] = function (request, data, root) {
  var i6712 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer' )
  var i6713 = data
  i6712.name = i6713[0]
  i6712.defaultWeight = i6713[1]
  i6712.blendingMode = i6713[2]
  i6712.avatarMask = i6713[3]
  i6712.syncedLayerIndex = i6713[4]
  i6712.syncedLayerAffectsTiming = !!i6713[5]
  i6712.syncedLayers = i6713[6]
  i6712.stateMachine = request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine', i6713[7], i6712.stateMachine)
  return i6712
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine"] = function (request, data, root) {
  var i6714 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine' )
  var i6715 = data
  i6714.id = i6715[0]
  i6714.name = i6715[1]
  i6714.path = i6715[2]
  var i6717 = i6715[3]
  var i6716 = []
  for(var i = 0; i < i6717.length; i += 1) {
    i6716.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState', i6717[i + 0]) );
  }
  i6714.states = i6716
  var i6719 = i6715[4]
  var i6718 = []
  for(var i = 0; i < i6719.length; i += 1) {
    i6718.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine', i6719[i + 0]) );
  }
  i6714.machines = i6718
  var i6721 = i6715[5]
  var i6720 = []
  for(var i = 0; i < i6721.length; i += 1) {
    i6720.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition', i6721[i + 0]) );
  }
  i6714.entryStateTransitions = i6720
  var i6723 = i6715[6]
  var i6722 = []
  for(var i = 0; i < i6723.length; i += 1) {
    i6722.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition', i6723[i + 0]) );
  }
  i6714.exitStateTransitions = i6722
  var i6725 = i6715[7]
  var i6724 = []
  for(var i = 0; i < i6725.length; i += 1) {
    i6724.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition', i6725[i + 0]) );
  }
  i6714.anyStateTransitions = i6724
  i6714.defaultStateId = i6715[8]
  return i6714
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState"] = function (request, data, root) {
  var i6728 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState' )
  var i6729 = data
  i6728.id = i6729[0]
  i6728.name = i6729[1]
  i6728.cycleOffset = i6729[2]
  i6728.cycleOffsetParameter = i6729[3]
  i6728.cycleOffsetParameterActive = !!i6729[4]
  i6728.mirror = !!i6729[5]
  i6728.mirrorParameter = i6729[6]
  i6728.mirrorParameterActive = !!i6729[7]
  i6728.motionId = i6729[8]
  i6728.nameHash = i6729[9]
  i6728.fullPathHash = i6729[10]
  i6728.speed = i6729[11]
  i6728.speedParameter = i6729[12]
  i6728.speedParameterActive = !!i6729[13]
  i6728.tag = i6729[14]
  i6728.tagHash = i6729[15]
  i6728.writeDefaultValues = !!i6729[16]
  var i6731 = i6729[17]
  var i6730 = []
  for(var i = 0; i < i6731.length; i += 2) {
  request.r(i6731[i + 0], i6731[i + 1], 2, i6730, '')
  }
  i6728.behaviours = i6730
  var i6733 = i6729[18]
  var i6732 = []
  for(var i = 0; i < i6733.length; i += 1) {
    i6732.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition', i6733[i + 0]) );
  }
  i6728.transitions = i6732
  return i6728
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition"] = function (request, data, root) {
  var i6738 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition' )
  var i6739 = data
  i6738.fullPath = i6739[0]
  i6738.canTransitionToSelf = !!i6739[1]
  i6738.duration = i6739[2]
  i6738.exitTime = i6739[3]
  i6738.hasExitTime = !!i6739[4]
  i6738.hasFixedDuration = !!i6739[5]
  i6738.interruptionSource = i6739[6]
  i6738.offset = i6739[7]
  i6738.orderedInterruption = !!i6739[8]
  i6738.destinationStateId = i6739[9]
  i6738.isExit = !!i6739[10]
  i6738.mute = !!i6739[11]
  i6738.solo = !!i6739[12]
  var i6741 = i6739[13]
  var i6740 = []
  for(var i = 0; i < i6741.length; i += 1) {
    i6740.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition', i6741[i + 0]) );
  }
  i6738.conditions = i6740
  return i6738
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition"] = function (request, data, root) {
  var i6746 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition' )
  var i6747 = data
  i6746.destinationStateId = i6747[0]
  i6746.isExit = !!i6747[1]
  i6746.mute = !!i6747[2]
  i6746.solo = !!i6747[3]
  var i6749 = i6747[4]
  var i6748 = []
  for(var i = 0; i < i6749.length; i += 1) {
    i6748.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition', i6749[i + 0]) );
  }
  i6746.conditions = i6748
  return i6746
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition"] = function (request, data, root) {
  var i6752 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition' )
  var i6753 = data
  i6752.mode = i6753[0]
  i6752.parameter = i6753[1]
  i6752.threshold = i6753[2]
  return i6752
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter"] = function (request, data, root) {
  var i6756 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter' )
  var i6757 = data
  i6756.defaultBool = !!i6757[0]
  i6756.defaultFloat = i6757[1]
  i6756.defaultInt = i6757[2]
  i6756.name = i6757[3]
  i6756.nameHash = i6757[4]
  i6756.type = i6757[5]
  return i6756
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.TextAsset"] = function (request, data, root) {
  var i6758 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.TextAsset' )
  var i6759 = data
  i6758.name = i6759[0]
  i6758.bytes64 = i6759[1]
  i6758.data = i6759[2]
  return i6758
}

Deserializers["TMPro.TMP_FontAsset"] = function (request, data, root) {
  var i6760 = root || request.c( 'TMPro.TMP_FontAsset' )
  var i6761 = data
  i6760.hashCode = i6761[0]
  request.r(i6761[1], i6761[2], 0, i6760, 'material')
  i6760.materialHashCode = i6761[3]
  request.r(i6761[4], i6761[5], 0, i6760, 'atlas')
  i6760.normalStyle = i6761[6]
  i6760.normalSpacingOffset = i6761[7]
  i6760.boldStyle = i6761[8]
  i6760.boldSpacing = i6761[9]
  i6760.italicStyle = i6761[10]
  i6760.tabSize = i6761[11]
  i6760.m_Version = i6761[12]
  i6760.m_SourceFontFileGUID = i6761[13]
  request.r(i6761[14], i6761[15], 0, i6760, 'm_SourceFontFile_EditorRef')
  request.r(i6761[16], i6761[17], 0, i6760, 'm_SourceFontFile')
  i6760.m_AtlasPopulationMode = i6761[18]
  i6760.m_FaceInfo = request.d('UnityEngine.TextCore.FaceInfo', i6761[19], i6760.m_FaceInfo)
  var i6763 = i6761[20]
  var i6762 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.Glyph')))
  for(var i = 0; i < i6763.length; i += 1) {
    i6762.add(request.d('UnityEngine.TextCore.Glyph', i6763[i + 0]));
  }
  i6760.m_GlyphTable = i6762
  var i6765 = i6761[21]
  var i6764 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Character')))
  for(var i = 0; i < i6765.length; i += 1) {
    i6764.add(request.d('TMPro.TMP_Character', i6765[i + 0]));
  }
  i6760.m_CharacterTable = i6764
  var i6767 = i6761[22]
  var i6766 = []
  for(var i = 0; i < i6767.length; i += 2) {
  request.r(i6767[i + 0], i6767[i + 1], 2, i6766, '')
  }
  i6760.m_AtlasTextures = i6766
  i6760.m_AtlasTextureIndex = i6761[23]
  i6760.m_IsMultiAtlasTexturesEnabled = !!i6761[24]
  i6760.m_ClearDynamicDataOnBuild = !!i6761[25]
  var i6769 = i6761[26]
  var i6768 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.GlyphRect')))
  for(var i = 0; i < i6769.length; i += 1) {
    i6768.add(request.d('UnityEngine.TextCore.GlyphRect', i6769[i + 0]));
  }
  i6760.m_UsedGlyphRects = i6768
  var i6771 = i6761[27]
  var i6770 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.GlyphRect')))
  for(var i = 0; i < i6771.length; i += 1) {
    i6770.add(request.d('UnityEngine.TextCore.GlyphRect', i6771[i + 0]));
  }
  i6760.m_FreeGlyphRects = i6770
  i6760.m_fontInfo = request.d('TMPro.FaceInfo_Legacy', i6761[28], i6760.m_fontInfo)
  i6760.m_AtlasWidth = i6761[29]
  i6760.m_AtlasHeight = i6761[30]
  i6760.m_AtlasPadding = i6761[31]
  i6760.m_AtlasRenderMode = i6761[32]
  var i6773 = i6761[33]
  var i6772 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Glyph')))
  for(var i = 0; i < i6773.length; i += 1) {
    i6772.add(request.d('TMPro.TMP_Glyph', i6773[i + 0]));
  }
  i6760.m_glyphInfoList = i6772
  i6760.m_KerningTable = request.d('TMPro.KerningTable', i6761[34], i6760.m_KerningTable)
  i6760.m_FontFeatureTable = request.d('TMPro.TMP_FontFeatureTable', i6761[35], i6760.m_FontFeatureTable)
  var i6775 = i6761[36]
  var i6774 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i6775.length; i += 2) {
  request.r(i6775[i + 0], i6775[i + 1], 1, i6774, '')
  }
  i6760.fallbackFontAssets = i6774
  var i6777 = i6761[37]
  var i6776 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i6777.length; i += 2) {
  request.r(i6777[i + 0], i6777[i + 1], 1, i6776, '')
  }
  i6760.m_FallbackFontAssetTable = i6776
  i6760.m_CreationSettings = request.d('TMPro.FontAssetCreationSettings', i6761[38], i6760.m_CreationSettings)
  var i6779 = i6761[39]
  var i6778 = []
  for(var i = 0; i < i6779.length; i += 1) {
    i6778.push( request.d('TMPro.TMP_FontWeightPair', i6779[i + 0]) );
  }
  i6760.m_FontWeightTable = i6778
  var i6781 = i6761[40]
  var i6780 = []
  for(var i = 0; i < i6781.length; i += 1) {
    i6780.push( request.d('TMPro.TMP_FontWeightPair', i6781[i + 0]) );
  }
  i6760.fontWeights = i6780
  return i6760
}

Deserializers["UnityEngine.TextCore.FaceInfo"] = function (request, data, root) {
  var i6782 = root || request.c( 'UnityEngine.TextCore.FaceInfo' )
  var i6783 = data
  i6782.m_FaceIndex = i6783[0]
  i6782.m_FamilyName = i6783[1]
  i6782.m_StyleName = i6783[2]
  i6782.m_PointSize = i6783[3]
  i6782.m_Scale = i6783[4]
  i6782.m_UnitsPerEM = i6783[5]
  i6782.m_LineHeight = i6783[6]
  i6782.m_AscentLine = i6783[7]
  i6782.m_CapLine = i6783[8]
  i6782.m_MeanLine = i6783[9]
  i6782.m_Baseline = i6783[10]
  i6782.m_DescentLine = i6783[11]
  i6782.m_SuperscriptOffset = i6783[12]
  i6782.m_SuperscriptSize = i6783[13]
  i6782.m_SubscriptOffset = i6783[14]
  i6782.m_SubscriptSize = i6783[15]
  i6782.m_UnderlineOffset = i6783[16]
  i6782.m_UnderlineThickness = i6783[17]
  i6782.m_StrikethroughOffset = i6783[18]
  i6782.m_StrikethroughThickness = i6783[19]
  i6782.m_TabWidth = i6783[20]
  return i6782
}

Deserializers["UnityEngine.TextCore.Glyph"] = function (request, data, root) {
  var i6786 = root || request.c( 'UnityEngine.TextCore.Glyph' )
  var i6787 = data
  i6786.m_Index = i6787[0]
  i6786.m_Metrics = request.d('UnityEngine.TextCore.GlyphMetrics', i6787[1], i6786.m_Metrics)
  i6786.m_GlyphRect = request.d('UnityEngine.TextCore.GlyphRect', i6787[2], i6786.m_GlyphRect)
  i6786.m_Scale = i6787[3]
  i6786.m_AtlasIndex = i6787[4]
  i6786.m_ClassDefinitionType = i6787[5]
  return i6786
}

Deserializers["UnityEngine.TextCore.GlyphMetrics"] = function (request, data, root) {
  var i6788 = root || request.c( 'UnityEngine.TextCore.GlyphMetrics' )
  var i6789 = data
  i6788.m_Width = i6789[0]
  i6788.m_Height = i6789[1]
  i6788.m_HorizontalBearingX = i6789[2]
  i6788.m_HorizontalBearingY = i6789[3]
  i6788.m_HorizontalAdvance = i6789[4]
  return i6788
}

Deserializers["UnityEngine.TextCore.GlyphRect"] = function (request, data, root) {
  var i6790 = root || request.c( 'UnityEngine.TextCore.GlyphRect' )
  var i6791 = data
  i6790.m_X = i6791[0]
  i6790.m_Y = i6791[1]
  i6790.m_Width = i6791[2]
  i6790.m_Height = i6791[3]
  return i6790
}

Deserializers["TMPro.TMP_Character"] = function (request, data, root) {
  var i6794 = root || request.c( 'TMPro.TMP_Character' )
  var i6795 = data
  i6794.m_ElementType = i6795[0]
  i6794.m_Unicode = i6795[1]
  i6794.m_GlyphIndex = i6795[2]
  i6794.m_Scale = i6795[3]
  return i6794
}

Deserializers["TMPro.FaceInfo_Legacy"] = function (request, data, root) {
  var i6800 = root || request.c( 'TMPro.FaceInfo_Legacy' )
  var i6801 = data
  i6800.Name = i6801[0]
  i6800.PointSize = i6801[1]
  i6800.Scale = i6801[2]
  i6800.CharacterCount = i6801[3]
  i6800.LineHeight = i6801[4]
  i6800.Baseline = i6801[5]
  i6800.Ascender = i6801[6]
  i6800.CapHeight = i6801[7]
  i6800.Descender = i6801[8]
  i6800.CenterLine = i6801[9]
  i6800.SuperscriptOffset = i6801[10]
  i6800.SubscriptOffset = i6801[11]
  i6800.SubSize = i6801[12]
  i6800.Underline = i6801[13]
  i6800.UnderlineThickness = i6801[14]
  i6800.strikethrough = i6801[15]
  i6800.strikethroughThickness = i6801[16]
  i6800.TabWidth = i6801[17]
  i6800.Padding = i6801[18]
  i6800.AtlasWidth = i6801[19]
  i6800.AtlasHeight = i6801[20]
  return i6800
}

Deserializers["TMPro.TMP_Glyph"] = function (request, data, root) {
  var i6804 = root || request.c( 'TMPro.TMP_Glyph' )
  var i6805 = data
  i6804.id = i6805[0]
  i6804.x = i6805[1]
  i6804.y = i6805[2]
  i6804.width = i6805[3]
  i6804.height = i6805[4]
  i6804.xOffset = i6805[5]
  i6804.yOffset = i6805[6]
  i6804.xAdvance = i6805[7]
  i6804.scale = i6805[8]
  return i6804
}

Deserializers["TMPro.KerningTable"] = function (request, data, root) {
  var i6806 = root || request.c( 'TMPro.KerningTable' )
  var i6807 = data
  var i6809 = i6807[0]
  var i6808 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.KerningPair')))
  for(var i = 0; i < i6809.length; i += 1) {
    i6808.add(request.d('TMPro.KerningPair', i6809[i + 0]));
  }
  i6806.kerningPairs = i6808
  return i6806
}

Deserializers["TMPro.KerningPair"] = function (request, data, root) {
  var i6812 = root || request.c( 'TMPro.KerningPair' )
  var i6813 = data
  i6812.xOffset = i6813[0]
  i6812.m_FirstGlyph = i6813[1]
  i6812.m_FirstGlyphAdjustments = request.d('TMPro.GlyphValueRecord_Legacy', i6813[2], i6812.m_FirstGlyphAdjustments)
  i6812.m_SecondGlyph = i6813[3]
  i6812.m_SecondGlyphAdjustments = request.d('TMPro.GlyphValueRecord_Legacy', i6813[4], i6812.m_SecondGlyphAdjustments)
  i6812.m_IgnoreSpacingAdjustments = !!i6813[5]
  return i6812
}

Deserializers["TMPro.TMP_FontFeatureTable"] = function (request, data, root) {
  var i6814 = root || request.c( 'TMPro.TMP_FontFeatureTable' )
  var i6815 = data
  var i6817 = i6815[0]
  var i6816 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_GlyphPairAdjustmentRecord')))
  for(var i = 0; i < i6817.length; i += 1) {
    i6816.add(request.d('TMPro.TMP_GlyphPairAdjustmentRecord', i6817[i + 0]));
  }
  i6814.m_GlyphPairAdjustmentRecords = i6816
  return i6814
}

Deserializers["TMPro.TMP_GlyphPairAdjustmentRecord"] = function (request, data, root) {
  var i6820 = root || request.c( 'TMPro.TMP_GlyphPairAdjustmentRecord' )
  var i6821 = data
  i6820.m_FirstAdjustmentRecord = request.d('TMPro.TMP_GlyphAdjustmentRecord', i6821[0], i6820.m_FirstAdjustmentRecord)
  i6820.m_SecondAdjustmentRecord = request.d('TMPro.TMP_GlyphAdjustmentRecord', i6821[1], i6820.m_SecondAdjustmentRecord)
  i6820.m_FeatureLookupFlags = i6821[2]
  return i6820
}

Deserializers["TMPro.FontAssetCreationSettings"] = function (request, data, root) {
  var i6824 = root || request.c( 'TMPro.FontAssetCreationSettings' )
  var i6825 = data
  i6824.sourceFontFileName = i6825[0]
  i6824.sourceFontFileGUID = i6825[1]
  i6824.pointSizeSamplingMode = i6825[2]
  i6824.pointSize = i6825[3]
  i6824.padding = i6825[4]
  i6824.packingMode = i6825[5]
  i6824.atlasWidth = i6825[6]
  i6824.atlasHeight = i6825[7]
  i6824.characterSetSelectionMode = i6825[8]
  i6824.characterSequence = i6825[9]
  i6824.referencedFontAssetGUID = i6825[10]
  i6824.referencedTextAssetGUID = i6825[11]
  i6824.fontStyle = i6825[12]
  i6824.fontStyleModifier = i6825[13]
  i6824.renderMode = i6825[14]
  i6824.includeFontFeatures = !!i6825[15]
  return i6824
}

Deserializers["TMPro.TMP_FontWeightPair"] = function (request, data, root) {
  var i6828 = root || request.c( 'TMPro.TMP_FontWeightPair' )
  var i6829 = data
  request.r(i6829[0], i6829[1], 0, i6828, 'regularTypeface')
  request.r(i6829[2], i6829[3], 0, i6828, 'italicTypeface')
  return i6828
}

Deserializers["Spine.Unity.SkeletonDataAsset"] = function (request, data, root) {
  var i6830 = root || request.c( 'Spine.Unity.SkeletonDataAsset' )
  var i6831 = data
  var i6833 = i6831[0]
  var i6832 = []
  for(var i = 0; i < i6833.length; i += 2) {
  request.r(i6833[i + 0], i6833[i + 1], 2, i6832, '')
  }
  i6830.atlasAssets = i6832
  i6830.scale = i6831[1]
  request.r(i6831[2], i6831[3], 0, i6830, 'skeletonJSON')
  i6830.isUpgradingBlendModeMaterials = !!i6831[4]
  i6830.blendModeMaterials = request.d('Spine.Unity.BlendModeMaterials', i6831[5], i6830.blendModeMaterials)
  var i6835 = i6831[6]
  var i6834 = new (System.Collections.Generic.List$1(Bridge.ns('Spine.Unity.SkeletonDataModifierAsset')))
  for(var i = 0; i < i6835.length; i += 2) {
  request.r(i6835[i + 0], i6835[i + 1], 1, i6834, '')
  }
  i6830.skeletonDataModifiers = i6834
  var i6837 = i6831[7]
  var i6836 = []
  for(var i = 0; i < i6837.length; i += 1) {
    i6836.push( i6837[i + 0] );
  }
  i6830.fromAnimation = i6836
  var i6839 = i6831[8]
  var i6838 = []
  for(var i = 0; i < i6839.length; i += 1) {
    i6838.push( i6839[i + 0] );
  }
  i6830.toAnimation = i6838
  i6830.duration = i6831[9]
  i6830.defaultMix = i6831[10]
  request.r(i6831[11], i6831[12], 0, i6830, 'controller')
  return i6830
}

Deserializers["Spine.Unity.BlendModeMaterials"] = function (request, data, root) {
  var i6842 = root || request.c( 'Spine.Unity.BlendModeMaterials' )
  var i6843 = data
  i6842.applyAdditiveMaterial = !!i6843[0]
  var i6845 = i6843[1]
  var i6844 = new (System.Collections.Generic.List$1(Bridge.ns('Spine.Unity.BlendModeMaterials+ReplacementMaterial')))
  for(var i = 0; i < i6845.length; i += 1) {
    i6844.add(request.d('Spine.Unity.BlendModeMaterials+ReplacementMaterial', i6845[i + 0]));
  }
  i6842.additiveMaterials = i6844
  var i6847 = i6843[2]
  var i6846 = new (System.Collections.Generic.List$1(Bridge.ns('Spine.Unity.BlendModeMaterials+ReplacementMaterial')))
  for(var i = 0; i < i6847.length; i += 1) {
    i6846.add(request.d('Spine.Unity.BlendModeMaterials+ReplacementMaterial', i6847[i + 0]));
  }
  i6842.multiplyMaterials = i6846
  var i6849 = i6843[3]
  var i6848 = new (System.Collections.Generic.List$1(Bridge.ns('Spine.Unity.BlendModeMaterials+ReplacementMaterial')))
  for(var i = 0; i < i6849.length; i += 1) {
    i6848.add(request.d('Spine.Unity.BlendModeMaterials+ReplacementMaterial', i6849[i + 0]));
  }
  i6842.screenMaterials = i6848
  i6842.requiresBlendModeMaterials = !!i6843[4]
  return i6842
}

Deserializers["Spine.Unity.BlendModeMaterials+ReplacementMaterial"] = function (request, data, root) {
  var i6852 = root || request.c( 'Spine.Unity.BlendModeMaterials+ReplacementMaterial' )
  var i6853 = data
  i6852.pageName = i6853[0]
  request.r(i6853[1], i6853[2], 0, i6852, 'material')
  return i6852
}

Deserializers["Spine.Unity.SpineAtlasAsset"] = function (request, data, root) {
  var i6856 = root || request.c( 'Spine.Unity.SpineAtlasAsset' )
  var i6857 = data
  request.r(i6857[0], i6857[1], 0, i6856, 'atlasFile')
  var i6859 = i6857[2]
  var i6858 = []
  for(var i = 0; i < i6859.length; i += 2) {
  request.r(i6859[i + 0], i6859[i + 1], 2, i6858, '')
  }
  i6856.materials = i6858
  i6856.textureLoadingMode = i6857[3]
  request.r(i6857[4], i6857[5], 0, i6856, 'onDemandTextureLoader')
  return i6856
}

Deserializers["AudioClipTable"] = function (request, data, root) {
  var i6860 = root || request.c( 'AudioClipTable' )
  var i6861 = data
  var i6863 = i6861[0]
  var i6862 = []
  for(var i = 0; i < i6863.length; i += 1) {
    i6862.push( request.d('AudioClipTable+AudioClipWithKey', i6863[i + 0]) );
  }
  i6860.data = i6862
  return i6860
}

Deserializers["AudioClipTable+AudioClipWithKey"] = function (request, data, root) {
  var i6866 = root || request.c( 'AudioClipTable+AudioClipWithKey' )
  var i6867 = data
  i6866.key = i6867[0]
  request.r(i6867[1], i6867[2], 0, i6866, 'clip')
  return i6866
}

Deserializers["DG.Tweening.Core.DOTweenSettings"] = function (request, data, root) {
  var i6868 = root || request.c( 'DG.Tweening.Core.DOTweenSettings' )
  var i6869 = data
  i6868.useSafeMode = !!i6869[0]
  i6868.safeModeOptions = request.d('DG.Tweening.Core.DOTweenSettings+SafeModeOptions', i6869[1], i6868.safeModeOptions)
  i6868.timeScale = i6869[2]
  i6868.unscaledTimeScale = i6869[3]
  i6868.useSmoothDeltaTime = !!i6869[4]
  i6868.maxSmoothUnscaledTime = i6869[5]
  i6868.rewindCallbackMode = i6869[6]
  i6868.showUnityEditorReport = !!i6869[7]
  i6868.logBehaviour = i6869[8]
  i6868.drawGizmos = !!i6869[9]
  i6868.defaultRecyclable = !!i6869[10]
  i6868.defaultAutoPlay = i6869[11]
  i6868.defaultUpdateType = i6869[12]
  i6868.defaultTimeScaleIndependent = !!i6869[13]
  i6868.defaultEaseType = i6869[14]
  i6868.defaultEaseOvershootOrAmplitude = i6869[15]
  i6868.defaultEasePeriod = i6869[16]
  i6868.defaultAutoKill = !!i6869[17]
  i6868.defaultLoopType = i6869[18]
  i6868.debugMode = !!i6869[19]
  i6868.debugStoreTargetId = !!i6869[20]
  i6868.showPreviewPanel = !!i6869[21]
  i6868.storeSettingsLocation = i6869[22]
  i6868.modules = request.d('DG.Tweening.Core.DOTweenSettings+ModulesSetup', i6869[23], i6868.modules)
  i6868.createASMDEF = !!i6869[24]
  i6868.showPlayingTweens = !!i6869[25]
  i6868.showPausedTweens = !!i6869[26]
  return i6868
}

Deserializers["DG.Tweening.Core.DOTweenSettings+SafeModeOptions"] = function (request, data, root) {
  var i6870 = root || request.c( 'DG.Tweening.Core.DOTweenSettings+SafeModeOptions' )
  var i6871 = data
  i6870.logBehaviour = i6871[0]
  i6870.nestedTweenFailureBehaviour = i6871[1]
  return i6870
}

Deserializers["DG.Tweening.Core.DOTweenSettings+ModulesSetup"] = function (request, data, root) {
  var i6872 = root || request.c( 'DG.Tweening.Core.DOTweenSettings+ModulesSetup' )
  var i6873 = data
  i6872.showPanel = !!i6873[0]
  i6872.audioEnabled = !!i6873[1]
  i6872.physicsEnabled = !!i6873[2]
  i6872.physics2DEnabled = !!i6873[3]
  i6872.spriteEnabled = !!i6873[4]
  i6872.uiEnabled = !!i6873[5]
  i6872.textMeshProEnabled = !!i6873[6]
  i6872.tk2DEnabled = !!i6873[7]
  i6872.deAudioEnabled = !!i6873[8]
  i6872.deUnityExtendedEnabled = !!i6873[9]
  i6872.epoOutlineEnabled = !!i6873[10]
  return i6872
}

Deserializers["TMPro.TMP_Settings"] = function (request, data, root) {
  var i6874 = root || request.c( 'TMPro.TMP_Settings' )
  var i6875 = data
  i6874.m_enableWordWrapping = !!i6875[0]
  i6874.m_enableKerning = !!i6875[1]
  i6874.m_enableExtraPadding = !!i6875[2]
  i6874.m_enableTintAllSprites = !!i6875[3]
  i6874.m_enableParseEscapeCharacters = !!i6875[4]
  i6874.m_EnableRaycastTarget = !!i6875[5]
  i6874.m_GetFontFeaturesAtRuntime = !!i6875[6]
  i6874.m_missingGlyphCharacter = i6875[7]
  i6874.m_warningsDisabled = !!i6875[8]
  request.r(i6875[9], i6875[10], 0, i6874, 'm_defaultFontAsset')
  i6874.m_defaultFontAssetPath = i6875[11]
  i6874.m_defaultFontSize = i6875[12]
  i6874.m_defaultAutoSizeMinRatio = i6875[13]
  i6874.m_defaultAutoSizeMaxRatio = i6875[14]
  i6874.m_defaultTextMeshProTextContainerSize = new pc.Vec2( i6875[15], i6875[16] )
  i6874.m_defaultTextMeshProUITextContainerSize = new pc.Vec2( i6875[17], i6875[18] )
  i6874.m_autoSizeTextContainer = !!i6875[19]
  i6874.m_IsTextObjectScaleStatic = !!i6875[20]
  var i6877 = i6875[21]
  var i6876 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i6877.length; i += 2) {
  request.r(i6877[i + 0], i6877[i + 1], 1, i6876, '')
  }
  i6874.m_fallbackFontAssets = i6876
  i6874.m_matchMaterialPreset = !!i6875[22]
  request.r(i6875[23], i6875[24], 0, i6874, 'm_defaultSpriteAsset')
  i6874.m_defaultSpriteAssetPath = i6875[25]
  i6874.m_enableEmojiSupport = !!i6875[26]
  i6874.m_MissingCharacterSpriteUnicode = i6875[27]
  i6874.m_defaultColorGradientPresetsPath = i6875[28]
  request.r(i6875[29], i6875[30], 0, i6874, 'm_defaultStyleSheet')
  i6874.m_StyleSheetsResourcePath = i6875[31]
  request.r(i6875[32], i6875[33], 0, i6874, 'm_leadingCharacters')
  request.r(i6875[34], i6875[35], 0, i6874, 'm_followingCharacters')
  i6874.m_UseModernHangulLineBreakingRules = !!i6875[36]
  return i6874
}

Deserializers["TMPro.TMP_SpriteAsset"] = function (request, data, root) {
  var i6878 = root || request.c( 'TMPro.TMP_SpriteAsset' )
  var i6879 = data
  i6878.hashCode = i6879[0]
  request.r(i6879[1], i6879[2], 0, i6878, 'material')
  i6878.materialHashCode = i6879[3]
  request.r(i6879[4], i6879[5], 0, i6878, 'spriteSheet')
  var i6881 = i6879[6]
  var i6880 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Sprite')))
  for(var i = 0; i < i6881.length; i += 1) {
    i6880.add(request.d('TMPro.TMP_Sprite', i6881[i + 0]));
  }
  i6878.spriteInfoList = i6880
  var i6883 = i6879[7]
  var i6882 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteAsset')))
  for(var i = 0; i < i6883.length; i += 2) {
  request.r(i6883[i + 0], i6883[i + 1], 1, i6882, '')
  }
  i6878.fallbackSpriteAssets = i6882
  i6878.m_Version = i6879[8]
  i6878.m_FaceInfo = request.d('UnityEngine.TextCore.FaceInfo', i6879[9], i6878.m_FaceInfo)
  var i6885 = i6879[10]
  var i6884 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteCharacter')))
  for(var i = 0; i < i6885.length; i += 1) {
    i6884.add(request.d('TMPro.TMP_SpriteCharacter', i6885[i + 0]));
  }
  i6878.m_SpriteCharacterTable = i6884
  var i6887 = i6879[11]
  var i6886 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteGlyph')))
  for(var i = 0; i < i6887.length; i += 1) {
    i6886.add(request.d('TMPro.TMP_SpriteGlyph', i6887[i + 0]));
  }
  i6878.m_SpriteGlyphTable = i6886
  return i6878
}

Deserializers["TMPro.TMP_Sprite"] = function (request, data, root) {
  var i6890 = root || request.c( 'TMPro.TMP_Sprite' )
  var i6891 = data
  i6890.name = i6891[0]
  i6890.hashCode = i6891[1]
  i6890.unicode = i6891[2]
  i6890.pivot = new pc.Vec2( i6891[3], i6891[4] )
  request.r(i6891[5], i6891[6], 0, i6890, 'sprite')
  i6890.id = i6891[7]
  i6890.x = i6891[8]
  i6890.y = i6891[9]
  i6890.width = i6891[10]
  i6890.height = i6891[11]
  i6890.xOffset = i6891[12]
  i6890.yOffset = i6891[13]
  i6890.xAdvance = i6891[14]
  i6890.scale = i6891[15]
  return i6890
}

Deserializers["TMPro.TMP_SpriteCharacter"] = function (request, data, root) {
  var i6896 = root || request.c( 'TMPro.TMP_SpriteCharacter' )
  var i6897 = data
  i6896.m_Name = i6897[0]
  i6896.m_HashCode = i6897[1]
  i6896.m_ElementType = i6897[2]
  i6896.m_Unicode = i6897[3]
  i6896.m_GlyphIndex = i6897[4]
  i6896.m_Scale = i6897[5]
  return i6896
}

Deserializers["TMPro.TMP_SpriteGlyph"] = function (request, data, root) {
  var i6900 = root || request.c( 'TMPro.TMP_SpriteGlyph' )
  var i6901 = data
  request.r(i6901[0], i6901[1], 0, i6900, 'sprite')
  i6900.m_Index = i6901[2]
  i6900.m_Metrics = request.d('UnityEngine.TextCore.GlyphMetrics', i6901[3], i6900.m_Metrics)
  i6900.m_GlyphRect = request.d('UnityEngine.TextCore.GlyphRect', i6901[4], i6900.m_GlyphRect)
  i6900.m_Scale = i6901[5]
  i6900.m_AtlasIndex = i6901[6]
  i6900.m_ClassDefinitionType = i6901[7]
  return i6900
}

Deserializers["TMPro.TMP_StyleSheet"] = function (request, data, root) {
  var i6902 = root || request.c( 'TMPro.TMP_StyleSheet' )
  var i6903 = data
  var i6905 = i6903[0]
  var i6904 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Style')))
  for(var i = 0; i < i6905.length; i += 1) {
    i6904.add(request.d('TMPro.TMP_Style', i6905[i + 0]));
  }
  i6902.m_StyleList = i6904
  return i6902
}

Deserializers["TMPro.TMP_Style"] = function (request, data, root) {
  var i6908 = root || request.c( 'TMPro.TMP_Style' )
  var i6909 = data
  i6908.m_Name = i6909[0]
  i6908.m_HashCode = i6909[1]
  i6908.m_OpeningDefinition = i6909[2]
  i6908.m_ClosingDefinition = i6909[3]
  i6908.m_OpeningTagArray = i6909[4]
  i6908.m_ClosingTagArray = i6909[5]
  i6908.m_OpeningTagUnicodeArray = i6909[6]
  i6908.m_ClosingTagUnicodeArray = i6909[7]
  return i6908
}

Deserializers["DailyLogInSO"] = function (request, data, root) {
  var i6910 = root || request.c( 'DailyLogInSO' )
  var i6911 = data
  var i6913 = i6911[0]
  var i6912 = new (System.Collections.Generic.List$1(Bridge.ns('DayReward')))
  for(var i = 0; i < i6913.length; i += 1) {
    i6912.add(request.d('DayReward', i6913[i + 0]));
  }
  i6910.DayRewards = i6912
  return i6910
}

Deserializers["DayReward"] = function (request, data, root) {
  var i6916 = root || request.c( 'DayReward' )
  var i6917 = data
  i6916.day = i6917[0]
  var i6919 = i6917[1]
  var i6918 = new (System.Collections.Generic.List$1(Bridge.ns('SingleReward')))
  for(var i = 0; i < i6919.length; i += 1) {
    i6918.add(request.d('SingleReward', i6919[i + 0]));
  }
  i6916.SingleRewards = i6918
  return i6916
}

Deserializers["SingleReward"] = function (request, data, root) {
  var i6922 = root || request.c( 'SingleReward' )
  var i6923 = data
  i6922.rewardType = i6923[0]
  request.r(i6923[1], i6923[2], 0, i6922, 'imgReward')
  i6922.amount = i6923[3]
  i6922.textAmountPos = new pc.Vec2( i6923[4], i6923[5] )
  return i6922
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources"] = function (request, data, root) {
  var i6924 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources' )
  var i6925 = data
  var i6927 = i6925[0]
  var i6926 = []
  for(var i = 0; i < i6927.length; i += 1) {
    i6926.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Resources+File', i6927[i + 0]) );
  }
  i6924.files = i6926
  i6924.componentToPrefabIds = i6925[1]
  return i6924
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources+File"] = function (request, data, root) {
  var i6930 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources+File' )
  var i6931 = data
  i6930.path = i6931[0]
  request.r(i6931[1], i6931[2], 0, i6930, 'unityObject')
  return i6930
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings"] = function (request, data, root) {
  var i6932 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings' )
  var i6933 = data
  var i6935 = i6933[0]
  var i6934 = []
  for(var i = 0; i < i6935.length; i += 1) {
    i6934.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder', i6935[i + 0]) );
  }
  i6932.scriptsExecutionOrder = i6934
  var i6937 = i6933[1]
  var i6936 = []
  for(var i = 0; i < i6937.length; i += 1) {
    i6936.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer', i6937[i + 0]) );
  }
  i6932.sortingLayers = i6936
  var i6939 = i6933[2]
  var i6938 = []
  for(var i = 0; i < i6939.length; i += 1) {
    i6938.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer', i6939[i + 0]) );
  }
  i6932.cullingLayers = i6938
  i6932.timeSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings', i6933[3], i6932.timeSettings)
  i6932.physicsSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings', i6933[4], i6932.physicsSettings)
  i6932.physics2DSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings', i6933[5], i6932.physics2DSettings)
  i6932.qualitySettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i6933[6], i6932.qualitySettings)
  i6932.enableRealtimeShadows = !!i6933[7]
  i6932.enableAutoInstancing = !!i6933[8]
  i6932.enableDynamicBatching = !!i6933[9]
  i6932.lightmapEncodingQuality = i6933[10]
  i6932.desiredColorSpace = i6933[11]
  var i6941 = i6933[12]
  var i6940 = []
  for(var i = 0; i < i6941.length; i += 1) {
    i6940.push( i6941[i + 0] );
  }
  i6932.allTags = i6940
  return i6932
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder"] = function (request, data, root) {
  var i6944 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder' )
  var i6945 = data
  i6944.name = i6945[0]
  i6944.value = i6945[1]
  return i6944
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer"] = function (request, data, root) {
  var i6948 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer' )
  var i6949 = data
  i6948.id = i6949[0]
  i6948.name = i6949[1]
  i6948.value = i6949[2]
  return i6948
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer"] = function (request, data, root) {
  var i6952 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer' )
  var i6953 = data
  i6952.id = i6953[0]
  i6952.name = i6953[1]
  return i6952
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings"] = function (request, data, root) {
  var i6954 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings' )
  var i6955 = data
  i6954.fixedDeltaTime = i6955[0]
  i6954.maximumDeltaTime = i6955[1]
  i6954.timeScale = i6955[2]
  i6954.maximumParticleTimestep = i6955[3]
  return i6954
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings"] = function (request, data, root) {
  var i6956 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings' )
  var i6957 = data
  i6956.gravity = new pc.Vec3( i6957[0], i6957[1], i6957[2] )
  i6956.defaultSolverIterations = i6957[3]
  i6956.bounceThreshold = i6957[4]
  i6956.autoSyncTransforms = !!i6957[5]
  i6956.autoSimulation = !!i6957[6]
  var i6959 = i6957[7]
  var i6958 = []
  for(var i = 0; i < i6959.length; i += 1) {
    i6958.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask', i6959[i + 0]) );
  }
  i6956.collisionMatrix = i6958
  return i6956
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask"] = function (request, data, root) {
  var i6962 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask' )
  var i6963 = data
  i6962.enabled = !!i6963[0]
  i6962.layerId = i6963[1]
  i6962.otherLayerId = i6963[2]
  return i6962
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings"] = function (request, data, root) {
  var i6964 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings' )
  var i6965 = data
  request.r(i6965[0], i6965[1], 0, i6964, 'material')
  i6964.gravity = new pc.Vec2( i6965[2], i6965[3] )
  i6964.positionIterations = i6965[4]
  i6964.velocityIterations = i6965[5]
  i6964.velocityThreshold = i6965[6]
  i6964.maxLinearCorrection = i6965[7]
  i6964.maxAngularCorrection = i6965[8]
  i6964.maxTranslationSpeed = i6965[9]
  i6964.maxRotationSpeed = i6965[10]
  i6964.baumgarteScale = i6965[11]
  i6964.baumgarteTOIScale = i6965[12]
  i6964.timeToSleep = i6965[13]
  i6964.linearSleepTolerance = i6965[14]
  i6964.angularSleepTolerance = i6965[15]
  i6964.defaultContactOffset = i6965[16]
  i6964.autoSimulation = !!i6965[17]
  i6964.queriesHitTriggers = !!i6965[18]
  i6964.queriesStartInColliders = !!i6965[19]
  i6964.callbacksOnDisable = !!i6965[20]
  i6964.reuseCollisionCallbacks = !!i6965[21]
  i6964.autoSyncTransforms = !!i6965[22]
  var i6967 = i6965[23]
  var i6966 = []
  for(var i = 0; i < i6967.length; i += 1) {
    i6966.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask', i6967[i + 0]) );
  }
  i6964.collisionMatrix = i6966
  return i6964
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask"] = function (request, data, root) {
  var i6970 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask' )
  var i6971 = data
  i6970.enabled = !!i6971[0]
  i6970.layerId = i6971[1]
  i6970.otherLayerId = i6971[2]
  return i6970
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.QualitySettings"] = function (request, data, root) {
  var i6972 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.QualitySettings' )
  var i6973 = data
  var i6975 = i6973[0]
  var i6974 = []
  for(var i = 0; i < i6975.length; i += 1) {
    i6974.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i6975[i + 0]) );
  }
  i6972.qualityLevels = i6974
  var i6977 = i6973[1]
  var i6976 = []
  for(var i = 0; i < i6977.length; i += 1) {
    i6976.push( i6977[i + 0] );
  }
  i6972.names = i6976
  i6972.shadows = i6973[2]
  i6972.anisotropicFiltering = i6973[3]
  i6972.antiAliasing = i6973[4]
  i6972.lodBias = i6973[5]
  i6972.shadowCascades = i6973[6]
  i6972.shadowDistance = i6973[7]
  i6972.shadowmaskMode = i6973[8]
  i6972.shadowProjection = i6973[9]
  i6972.shadowResolution = i6973[10]
  i6972.softParticles = !!i6973[11]
  i6972.softVegetation = !!i6973[12]
  i6972.activeColorSpace = i6973[13]
  i6972.desiredColorSpace = i6973[14]
  i6972.masterTextureLimit = i6973[15]
  i6972.maxQueuedFrames = i6973[16]
  i6972.particleRaycastBudget = i6973[17]
  i6972.pixelLightCount = i6973[18]
  i6972.realtimeReflectionProbes = !!i6973[19]
  i6972.shadowCascade2Split = i6973[20]
  i6972.shadowCascade4Split = new pc.Vec3( i6973[21], i6973[22], i6973[23] )
  i6972.streamingMipmapsActive = !!i6973[24]
  i6972.vSyncCount = i6973[25]
  i6972.asyncUploadBufferSize = i6973[26]
  i6972.asyncUploadTimeSlice = i6973[27]
  i6972.billboardsFaceCameraPosition = !!i6973[28]
  i6972.shadowNearPlaneOffset = i6973[29]
  i6972.streamingMipmapsMemoryBudget = i6973[30]
  i6972.maximumLODLevel = i6973[31]
  i6972.streamingMipmapsAddAllCameras = !!i6973[32]
  i6972.streamingMipmapsMaxLevelReduction = i6973[33]
  i6972.streamingMipmapsRenderersPerFrame = i6973[34]
  i6972.resolutionScalingFixedDPIFactor = i6973[35]
  i6972.streamingMipmapsMaxFileIORequests = i6973[36]
  i6972.currentQualityLevel = i6973[37]
  return i6972
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame"] = function (request, data, root) {
  var i6982 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame' )
  var i6983 = data
  i6982.weight = i6983[0]
  i6982.vertices = i6983[1]
  i6982.normals = i6983[2]
  i6982.tangents = i6983[3]
  return i6982
}

Deserializers["System.DateTime"] = function (request, data, root) {
  var i6984 = root || request.c( 'System.DateTime' )
  var i6985 = data
  return i6984
}

Deserializers["TMPro.GlyphValueRecord_Legacy"] = function (request, data, root) {
  var i6986 = root || request.c( 'TMPro.GlyphValueRecord_Legacy' )
  var i6987 = data
  i6986.xPlacement = i6987[0]
  i6986.yPlacement = i6987[1]
  i6986.xAdvance = i6987[2]
  i6986.yAdvance = i6987[3]
  return i6986
}

Deserializers["TMPro.TMP_GlyphAdjustmentRecord"] = function (request, data, root) {
  var i6988 = root || request.c( 'TMPro.TMP_GlyphAdjustmentRecord' )
  var i6989 = data
  i6988.m_GlyphIndex = i6989[0]
  i6988.m_GlyphValueRecord = request.d('TMPro.TMP_GlyphValueRecord', i6989[1], i6988.m_GlyphValueRecord)
  return i6988
}

Deserializers["TMPro.TMP_GlyphValueRecord"] = function (request, data, root) {
  var i6990 = root || request.c( 'TMPro.TMP_GlyphValueRecord' )
  var i6991 = data
  i6990.m_XPlacement = i6991[0]
  i6990.m_YPlacement = i6991[1]
  i6990.m_XAdvance = i6991[2]
  i6990.m_YAdvance = i6991[3]
  return i6990
}

Deserializers.fields = {"Luna.Unity.DTO.UnityEngine.Components.Transform":{"position":0,"scale":3,"rotation":6},"Luna.Unity.DTO.UnityEngine.Components.ParticleSystem":{"main":0,"colorBySpeed":1,"colorOverLifetime":2,"emission":3,"rotationBySpeed":4,"rotationOverLifetime":5,"shape":6,"sizeBySpeed":7,"sizeOverLifetime":8,"textureSheetAnimation":9,"velocityOverLifetime":10,"noise":11,"inheritVelocity":12,"forceOverLifetime":13,"limitVelocityOverLifetime":14,"useAutoRandomSeed":15,"randomSeed":16},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.MainModule":{"duration":0,"loop":1,"prewarm":2,"startDelay":3,"startLifetime":4,"startSpeed":5,"startSize3D":6,"startSizeX":7,"startSizeY":8,"startSizeZ":9,"startRotation3D":10,"startRotationX":11,"startRotationY":12,"startRotationZ":13,"startColor":14,"gravityModifier":15,"simulationSpace":16,"customSimulationSpace":17,"simulationSpeed":19,"useUnscaledTime":20,"scalingMode":21,"playOnAwake":22,"maxParticles":23,"emitterVelocityMode":24,"stopAction":25},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve":{"mode":0,"curveMin":1,"curveMax":2,"curveMultiplier":3,"constantMin":4,"constantMax":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient":{"mode":0,"gradientMin":1,"gradientMax":2,"colorMin":3,"colorMax":7},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient":{"mode":0,"colorKeys":1,"alphaKeys":2},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorBySpeedModule":{"enabled":0,"color":1,"range":2},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey":{"color":0,"time":4},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey":{"alpha":0,"time":1},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorOverLifetimeModule":{"enabled":0,"color":1},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.EmissionModule":{"enabled":0,"rateOverTime":1,"rateOverDistance":2,"bursts":3},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Burst":{"count":0,"cycleCount":1,"minCount":2,"maxCount":3,"repeatInterval":4,"time":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationBySpeedModule":{"enabled":0,"x":1,"y":2,"z":3,"separateAxes":4,"range":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationOverLifetimeModule":{"enabled":0,"x":1,"y":2,"z":3,"separateAxes":4},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ShapeModule":{"enabled":0,"shapeType":1,"randomDirectionAmount":2,"sphericalDirectionAmount":3,"randomPositionAmount":4,"alignToDirection":5,"radius":6,"radiusMode":7,"radiusSpread":8,"radiusSpeed":9,"radiusThickness":10,"angle":11,"length":12,"boxThickness":13,"meshShapeType":16,"mesh":17,"meshRenderer":19,"skinnedMeshRenderer":21,"useMeshMaterialIndex":23,"meshMaterialIndex":24,"useMeshColors":25,"normalOffset":26,"arc":27,"arcMode":28,"arcSpread":29,"arcSpeed":30,"donutRadius":31,"position":32,"rotation":35,"scale":38},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeBySpeedModule":{"enabled":0,"x":1,"y":2,"z":3,"separateAxes":4,"range":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeOverLifetimeModule":{"enabled":0,"x":1,"y":2,"z":3,"separateAxes":4},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.TextureSheetAnimationModule":{"enabled":0,"mode":1,"animation":2,"numTilesX":3,"numTilesY":4,"useRandomRow":5,"frameOverTime":6,"startFrame":7,"cycleCount":8,"rowIndex":9,"flipU":10,"flipV":11,"spriteCount":12,"sprites":13},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.VelocityOverLifetimeModule":{"enabled":0,"x":1,"y":2,"z":3,"radial":4,"speedModifier":5,"space":6,"orbitalX":7,"orbitalY":8,"orbitalZ":9,"orbitalOffsetX":10,"orbitalOffsetY":11,"orbitalOffsetZ":12},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.NoiseModule":{"enabled":0,"separateAxes":1,"strengthX":2,"strengthY":3,"strengthZ":4,"frequency":5,"damping":6,"octaveCount":7,"octaveMultiplier":8,"octaveScale":9,"quality":10,"scrollSpeed":11,"scrollSpeedMultiplier":12,"remapEnabled":13,"remapX":14,"remapY":15,"remapZ":16,"positionAmount":17,"rotationAmount":18,"sizeAmount":19},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.InheritVelocityModule":{"enabled":0,"mode":1,"curve":2},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ForceOverLifetimeModule":{"enabled":0,"x":1,"y":2,"z":3,"space":4,"randomized":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.LimitVelocityOverLifetimeModule":{"enabled":0,"limit":1,"limitX":2,"limitY":3,"limitZ":4,"dampen":5,"separateAxes":6,"space":7,"drag":8,"multiplyDragByParticleSize":9,"multiplyDragByParticleVelocity":10},"Luna.Unity.DTO.UnityEngine.Components.ParticleSystemRenderer":{"enabled":0,"sharedMaterial":1,"sharedMaterials":3,"receiveShadows":4,"shadowCastingMode":5,"sortingLayerID":6,"sortingOrder":7,"lightmapIndex":8,"lightmapSceneIndex":9,"lightmapScaleOffset":10,"lightProbeUsage":14,"reflectionProbeUsage":15,"mesh":16,"meshCount":18,"activeVertexStreamsCount":19,"alignment":20,"renderMode":21,"sortMode":22,"lengthScale":23,"velocityScale":24,"cameraVelocityScale":25,"normalDirection":26,"sortingFudge":27,"minParticleSize":28,"maxParticleSize":29,"pivot":30,"trailMaterial":33},"Luna.Unity.DTO.UnityEngine.Scene.GameObject":{"name":0,"tagId":1,"enabled":2,"isStatic":3,"layer":4},"Luna.Unity.DTO.UnityEngine.Assets.Material":{"name":0,"shader":1,"renderQueue":3,"enableInstancing":4,"floatParameters":5,"colorParameters":6,"vectorParameters":7,"textureParameters":8,"materialFlags":9},"Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag":{"name":0,"enabled":1},"Luna.Unity.DTO.UnityEngine.Textures.Texture2D":{"name":0,"width":1,"height":2,"mipmapCount":3,"anisoLevel":4,"filterMode":5,"hdr":6,"format":7,"wrapMode":8,"alphaIsTransparency":9,"alphaSource":10,"graphicsFormat":11,"sRGBTexture":12,"desiredColorSpace":13,"wrapU":14,"wrapV":15},"Luna.Unity.DTO.UnityEngine.Assets.Mesh":{"name":0,"halfPrecision":1,"useUInt32IndexFormat":2,"vertexCount":3,"aabb":4,"streams":5,"vertices":6,"subMeshes":7,"bindposes":8,"blendShapes":9},"Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh":{"triangles":0},"Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape":{"name":0,"frames":1},"Luna.Unity.DTO.UnityEngine.Components.RectTransform":{"pivot":0,"anchorMin":2,"anchorMax":4,"sizeDelta":6,"anchoredPosition3D":8,"rotation":11,"scale":15},"Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer":{"cullTransparentMesh":0},"Luna.Unity.DTO.UnityEngine.Components.Canvas":{"enabled":0,"planeDistance":1,"referencePixelsPerUnit":2,"isFallbackOverlay":3,"renderMode":4,"renderOrder":5,"sortingLayerName":6,"sortingOrder":7,"scaleFactor":8,"worldCamera":9,"overrideSorting":11,"pixelPerfect":12,"targetDisplay":13,"overridePixelPerfect":14},"Luna.Unity.DTO.UnityEngine.Components.SpriteRenderer":{"enabled":0,"sharedMaterial":1,"sharedMaterials":3,"receiveShadows":4,"shadowCastingMode":5,"sortingLayerID":6,"sortingOrder":7,"lightmapIndex":8,"lightmapSceneIndex":9,"lightmapScaleOffset":10,"lightProbeUsage":14,"reflectionProbeUsage":15,"color":16,"sprite":20,"flipX":22,"flipY":23,"drawMode":24,"size":25,"tileMode":27,"adaptiveModeThreshold":28,"maskInteraction":29,"spriteSortPoint":30},"Luna.Unity.DTO.UnityEngine.Components.BoxCollider2D":{"usedByComposite":0,"autoTiling":1,"size":2,"edgeRadius":4,"enabled":5,"isTrigger":6,"usedByEffector":7,"density":8,"offset":9,"material":11},"Luna.Unity.DTO.UnityEngine.Components.Animator":{"animatorController":0,"avatar":2,"updateMode":4,"hasTransformHierarchy":5,"applyRootMotion":6,"humanBones":7,"enabled":8},"Luna.Unity.DTO.UnityEngine.Components.BoxCollider":{"center":0,"size":3,"enabled":6,"isTrigger":7,"material":8},"Luna.Unity.DTO.UnityEngine.Components.Rigidbody2D":{"bodyType":0,"material":1,"simulated":3,"useAutoMass":4,"mass":5,"drag":6,"angularDrag":7,"gravityScale":8,"collisionDetectionMode":9,"sleepMode":10,"constraints":11},"Luna.Unity.DTO.UnityEngine.Components.AudioSource":{"clip":0,"outputAudioMixerGroup":2,"playOnAwake":4,"loop":5,"time":6,"volume":7,"pitch":8,"enabled":9},"Luna.Unity.DTO.UnityEngine.Components.Light":{"enabled":0,"type":1,"color":2,"cullingMask":6,"intensity":7,"range":8,"spotAngle":9,"shadows":10,"shadowNormalBias":11,"shadowBias":12,"shadowStrength":13,"shadowResolution":14,"lightmapBakeType":15,"renderMode":16,"cookie":17,"cookieSize":19},"Luna.Unity.DTO.UnityEngine.Components.Camera":{"enabled":0,"aspect":1,"orthographic":2,"orthographicSize":3,"backgroundColor":4,"nearClipPlane":8,"farClipPlane":9,"fieldOfView":10,"depth":11,"clearFlags":12,"cullingMask":13,"rect":14,"targetTexture":15,"usePhysicalProperties":17,"focalLength":18,"sensorSize":19,"lensShift":21,"gateFit":23,"commandBufferCount":24,"cameraType":25},"Luna.Unity.DTO.UnityEngine.Components.CanvasGroup":{"m_Alpha":0,"m_Interactable":1,"m_BlocksRaycasts":2,"m_IgnoreParentGroups":3,"enabled":4},"Luna.Unity.DTO.UnityEngine.Scene.Scene":{"name":0,"index":1,"startup":2},"Luna.Unity.DTO.UnityEngine.Components.MeshFilter":{"sharedMesh":0},"Luna.Unity.DTO.UnityEngine.Components.MeshRenderer":{"additionalVertexStreams":0,"enabled":2,"sharedMaterial":3,"sharedMaterials":5,"receiveShadows":6,"shadowCastingMode":7,"sortingLayerID":8,"sortingOrder":9,"lightmapIndex":10,"lightmapSceneIndex":11,"lightmapScaleOffset":12,"lightProbeUsage":16,"reflectionProbeUsage":17},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings":{"ambientIntensity":0,"reflectionIntensity":1,"ambientMode":2,"ambientLight":3,"ambientSkyColor":7,"ambientGroundColor":11,"ambientEquatorColor":15,"fogColor":19,"fogEndDistance":23,"fogStartDistance":24,"fogDensity":25,"fog":26,"skybox":27,"fogMode":29,"lightmaps":30,"lightProbes":31,"lightmapsMode":32,"mixedBakeMode":33,"environmentLightingMode":34,"ambientProbe":35,"referenceAmbientProbe":36,"useReferenceAmbientProbe":37,"customReflection":38,"defaultReflection":40,"defaultReflectionMode":42,"defaultReflectionResolution":43,"sunLightObjectId":44,"pixelLightCount":45,"defaultReflectionHDR":46,"hasLightDataAsset":47,"hasManualGenerate":48},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap":{"lightmapColor":0,"lightmapDirection":2},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes":{"bakedProbes":0,"positions":1,"hullRays":2,"tetrahedra":3,"neighbours":4,"matrices":5},"Luna.Unity.DTO.UnityEngine.Assets.Shader":{"ShaderCompilationErrors":0,"name":1,"guid":2,"shaderDefinedKeywords":3,"passes":4,"usePasses":5,"defaultParameterValues":6,"unityFallbackShader":7,"readDepth":9,"isCreatedByShaderGraph":10,"compiled":11},"Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError":{"shaderName":0,"errorMessage":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass":{"id":0,"subShaderIndex":1,"name":2,"passType":3,"grabPassTextureName":4,"usePass":5,"zTest":6,"zWrite":7,"culling":8,"blending":9,"alphaBlending":10,"colorWriteMask":11,"offsetUnits":12,"offsetFactor":13,"stencilRef":14,"stencilReadMask":15,"stencilWriteMask":16,"stencilOp":17,"stencilOpFront":18,"stencilOpBack":19,"tags":20,"passDefinedKeywords":21,"passDefinedKeywordGroups":22,"variants":23,"excludedVariants":24,"hasDepthReader":25},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value":{"val":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending":{"src":0,"dst":1,"op":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp":{"pass":0,"fail":1,"zFail":2,"comp":3},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup":{"keywords":0,"hasDiscard":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant":{"passId":0,"subShaderIndex":1,"keywords":2,"vertexProgram":3,"fragmentProgram":4,"exportedForWebGl2":5,"readDepth":6},"Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass":{"shader":0,"pass":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue":{"name":0,"type":1,"value":2,"textureValue":6,"shaderPropertyFlag":7},"Luna.Unity.DTO.UnityEngine.Textures.Sprite":{"name":0,"texture":1,"aabb":3,"vertices":4,"triangles":5,"textureRect":6,"packedRect":10,"border":14,"transparency":18,"bounds":19,"pixelsPerUnit":20,"textureWidth":21,"textureHeight":22,"nativeSize":23,"pivot":25,"textureRectOffset":27},"Luna.Unity.DTO.UnityEngine.Assets.AudioClip":{"name":0},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip":{"name":0,"wrapMode":1,"isLooping":2,"length":3,"curves":4,"events":5,"halfPrecision":6,"_frameRate":7,"localBounds":8,"hasMuscleCurves":9,"clipMuscleConstant":10,"clipBindingConstant":11},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve":{"path":0,"hash":1,"componentType":2,"property":3,"keys":4,"objectReferenceKeys":5},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey":{"time":0,"value":1},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent":{"functionName":0,"floatParameter":1,"intParameter":2,"stringParameter":3,"objectReferenceParameter":4,"time":6},"Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds":{"center":0,"extends":3},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant":{"genericBindings":0,"pptrCurveMapping":1},"Luna.Unity.DTO.UnityEngine.Assets.Font":{"name":0,"ascent":1,"originalLineHeight":2,"fontSize":3,"characterInfo":4,"texture":5,"originalFontSize":7},"Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo":{"index":0,"advance":1,"bearing":2,"glyphWidth":3,"glyphHeight":4,"minX":5,"maxX":6,"minY":7,"maxY":8,"uvBottomLeftX":9,"uvBottomLeftY":10,"uvBottomRightX":11,"uvBottomRightY":12,"uvTopLeftX":13,"uvTopLeftY":14,"uvTopRightX":15,"uvTopRightY":16},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorController":{"name":0,"layers":1,"parameters":2,"animationClips":3,"avatarUnsupported":4},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer":{"name":0,"defaultWeight":1,"blendingMode":2,"avatarMask":3,"syncedLayerIndex":4,"syncedLayerAffectsTiming":5,"syncedLayers":6,"stateMachine":7},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine":{"id":0,"name":1,"path":2,"states":3,"machines":4,"entryStateTransitions":5,"exitStateTransitions":6,"anyStateTransitions":7,"defaultStateId":8},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState":{"id":0,"name":1,"cycleOffset":2,"cycleOffsetParameter":3,"cycleOffsetParameterActive":4,"mirror":5,"mirrorParameter":6,"mirrorParameterActive":7,"motionId":8,"nameHash":9,"fullPathHash":10,"speed":11,"speedParameter":12,"speedParameterActive":13,"tag":14,"tagHash":15,"writeDefaultValues":16,"behaviours":17,"transitions":18},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition":{"fullPath":0,"canTransitionToSelf":1,"duration":2,"exitTime":3,"hasExitTime":4,"hasFixedDuration":5,"interruptionSource":6,"offset":7,"orderedInterruption":8,"destinationStateId":9,"isExit":10,"mute":11,"solo":12,"conditions":13},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition":{"destinationStateId":0,"isExit":1,"mute":2,"solo":3,"conditions":4},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition":{"mode":0,"parameter":1,"threshold":2},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter":{"defaultBool":0,"defaultFloat":1,"defaultInt":2,"name":3,"nameHash":4,"type":5},"Luna.Unity.DTO.UnityEngine.Assets.TextAsset":{"name":0,"bytes64":1,"data":2},"Luna.Unity.DTO.UnityEngine.Assets.Resources":{"files":0,"componentToPrefabIds":1},"Luna.Unity.DTO.UnityEngine.Assets.Resources+File":{"path":0,"unityObject":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings":{"scriptsExecutionOrder":0,"sortingLayers":1,"cullingLayers":2,"timeSettings":3,"physicsSettings":4,"physics2DSettings":5,"qualitySettings":6,"enableRealtimeShadows":7,"enableAutoInstancing":8,"enableDynamicBatching":9,"lightmapEncodingQuality":10,"desiredColorSpace":11,"allTags":12},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer":{"id":0,"name":1,"value":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer":{"id":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings":{"fixedDeltaTime":0,"maximumDeltaTime":1,"timeScale":2,"maximumParticleTimestep":3},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings":{"gravity":0,"defaultSolverIterations":3,"bounceThreshold":4,"autoSyncTransforms":5,"autoSimulation":6,"collisionMatrix":7},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings":{"material":0,"gravity":2,"positionIterations":4,"velocityIterations":5,"velocityThreshold":6,"maxLinearCorrection":7,"maxAngularCorrection":8,"maxTranslationSpeed":9,"maxRotationSpeed":10,"baumgarteScale":11,"baumgarteTOIScale":12,"timeToSleep":13,"linearSleepTolerance":14,"angularSleepTolerance":15,"defaultContactOffset":16,"autoSimulation":17,"queriesHitTriggers":18,"queriesStartInColliders":19,"callbacksOnDisable":20,"reuseCollisionCallbacks":21,"autoSyncTransforms":22,"collisionMatrix":23},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.QualitySettings":{"qualityLevels":0,"names":1,"shadows":2,"anisotropicFiltering":3,"antiAliasing":4,"lodBias":5,"shadowCascades":6,"shadowDistance":7,"shadowmaskMode":8,"shadowProjection":9,"shadowResolution":10,"softParticles":11,"softVegetation":12,"activeColorSpace":13,"desiredColorSpace":14,"masterTextureLimit":15,"maxQueuedFrames":16,"particleRaycastBudget":17,"pixelLightCount":18,"realtimeReflectionProbes":19,"shadowCascade2Split":20,"shadowCascade4Split":21,"streamingMipmapsActive":24,"vSyncCount":25,"asyncUploadBufferSize":26,"asyncUploadTimeSlice":27,"billboardsFaceCameraPosition":28,"shadowNearPlaneOffset":29,"streamingMipmapsMemoryBudget":30,"maximumLODLevel":31,"streamingMipmapsAddAllCameras":32,"streamingMipmapsMaxLevelReduction":33,"streamingMipmapsRenderersPerFrame":34,"resolutionScalingFixedDPIFactor":35,"streamingMipmapsMaxFileIORequests":36,"currentQualityLevel":37},"Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame":{"weight":0,"vertices":1,"normals":2,"tangents":3}}

Deserializers.requiredComponents = {"84":[85],"86":[85],"87":[85],"88":[85],"89":[85],"90":[85],"91":[92],"93":[46],"94":[95],"96":[95],"97":[95],"98":[95],"99":[95],"100":[95],"101":[95],"102":[36],"103":[36],"104":[36],"105":[36],"106":[36],"107":[36],"108":[36],"109":[36],"110":[36],"111":[36],"112":[36],"113":[36],"114":[36],"115":[46],"116":[70],"117":[118],"119":[118],"18":[7],"19":[12],"120":[12],"121":[12],"122":[12],"123":[12],"124":[12],"125":[12],"126":[12],"127":[12],"128":[12],"129":[12,128],"130":[12],"131":[12],"132":[46],"133":[7],"134":[135],"136":[137],"138":[46],"139":[140],"141":[7],"142":[14,7],"71":[70],"143":[14,7],"144":[32,70],"145":[70],"146":[70,69],"147":[95],"148":[36],"149":[140],"150":[151],"152":[7,14],"153":[7],"154":[70,7],"39":[7,14],"155":[7],"156":[14,7],"157":[70],"158":[14,7],"159":[7],"160":[161],"162":[145],"163":[70,69],"164":[143],"165":[145],"166":[167],"168":[145],"169":[145],"170":[151],"171":[151],"172":[145],"173":[135],"174":[25],"175":[7],"176":[7],"24":[18],"15":[14,7],"177":[7],"50":[18],"178":[7],"179":[7],"22":[7],"180":[7],"181":[7],"182":[7],"183":[7],"184":[7],"185":[7],"49":[14,7],"186":[7],"187":[7],"188":[7],"9":[7],"12":[14,7],"189":[7],"190":[61],"191":[61],"62":[61],"192":[61],"193":[46],"194":[46],"195":[135]}

Deserializers.types = ["UnityEngine.Transform","UnityEngine.ParticleSystem","UnityEngine.ParticleSystemRenderer","UnityEngine.Material","UnityEngine.Mesh","UnityEngine.Shader","UnityEngine.Texture2D","UnityEngine.RectTransform","UnityEngine.EventSystems.UIBehaviour","UnityEngine.UI.Slider","UnityEngine.MonoBehaviour","ComboVfx","UnityEngine.UI.Text","UnityEngine.GameObject","UnityEngine.CanvasRenderer","UnityEngine.UI.Image","UnityEngine.Sprite","UnityEngine.Font","UnityEngine.Canvas","BetterOutline","Shipper","ItemOrder","UnityEngine.UI.HorizontalLayoutGroup","UnityEngine.UI.Button","UnityEngine.UI.GraphicRaycaster","UnityEngine.SpriteRenderer","Grill","Plate","Skewer","LockOfGrillOB","SmokeGrill","UnityEngine.BoxCollider2D","UnityEngine.Animator","UnityEditor.Animations.AnimatorController","UnityEngine.BoxCollider","GrillMouseEvent","UnityEngine.Rigidbody2D","SkewerMouseEvent","PlateCompleted","TMPro.TextMeshProUGUI","TMPro.TMP_FontAsset","UnityEngine.AudioSource","UnityEngine.AudioClip","EpicToonFX.ETFXLightFade","UnityEngine.Light","Popup.PopupSystem","UnityEngine.Camera","PopupDarkEffect","Popup.BlockingImage","UnityEngine.UI.RawImage","UnityEngine.UI.CanvasScaler","UnityEngine.CanvasGroup","PopupLiteMessage","UnityEngine.UI.Shadow","PopupBlurEffect","PopupSample1","PopupSample2","RestUI","AudioManager","AudioClipTable","UnityEngine.AudioListener","UnityEngine.EventSystems.EventSystem","UnityEngine.EventSystems.StandaloneInputModule","PlayerDataPreview","UIManager","PlayScreen","PopUp","SafeArea","LevelCtr","UnityEngine.MeshFilter","UnityEngine.MeshRenderer","Spine.Unity.SkeletonAnimation","Tutorial","CoinManager","LevelDataCtrl","GameManager","Spine.Unity.SkeletonDataAsset","Spine.Unity.SpineAtlasAsset","UnityEngine.TextAsset","DG.Tweening.Core.DOTweenSettings","TMPro.TMP_Settings","TMPro.TMP_SpriteAsset","TMPro.TMP_StyleSheet","DailyLogInSO","UnityEngine.AudioLowPassFilter","UnityEngine.AudioBehaviour","UnityEngine.AudioHighPassFilter","UnityEngine.AudioReverbFilter","UnityEngine.AudioDistortionFilter","UnityEngine.AudioEchoFilter","UnityEngine.AudioChorusFilter","UnityEngine.Cloth","UnityEngine.SkinnedMeshRenderer","UnityEngine.FlareLayer","UnityEngine.ConstantForce","UnityEngine.Rigidbody","UnityEngine.Joint","UnityEngine.HingeJoint","UnityEngine.SpringJoint","UnityEngine.FixedJoint","UnityEngine.CharacterJoint","UnityEngine.ConfigurableJoint","UnityEngine.CompositeCollider2D","UnityEngine.Joint2D","UnityEngine.AnchoredJoint2D","UnityEngine.SpringJoint2D","UnityEngine.DistanceJoint2D","UnityEngine.FrictionJoint2D","UnityEngine.HingeJoint2D","UnityEngine.RelativeJoint2D","UnityEngine.SliderJoint2D","UnityEngine.TargetJoint2D","UnityEngine.FixedJoint2D","UnityEngine.WheelJoint2D","UnityEngine.ConstantForce2D","UnityEngine.StreamingController","UnityEngine.TextMesh","UnityEngine.Tilemaps.TilemapRenderer","UnityEngine.Tilemaps.Tilemap","UnityEngine.Tilemaps.TilemapCollider2D","Bevel","CharacterSpacing","CurveEffect","DepthEffect","InnerBevel","InnerOutline","OverlayTexture","GradientColor","LimitVisibleCharacters","Typewriter","SkewEffect","SoftShadow","CameraEffectApplier","UnityEngine.Rendering.UI.UIFoldout","Unity.VisualScripting.ScriptMachine","Unity.VisualScripting.Variables","UnityEngine.U2D.SpriteShapeController","UnityEngine.U2D.SpriteShapeRenderer","UnityEngine.U2D.PixelPerfectCamera","Spine.Unity.EditorSkeletonPlayer","Spine.Unity.ISkeletonAnimation","Spine.Unity.BoneFollowerGraphic","Spine.Unity.SkeletonSubmeshGraphic","Spine.Unity.SkeletonGraphic","Spine.Unity.SkeletonMecanim","Spine.Unity.SkeletonRenderer","Spine.Unity.SkeletonPartsRenderer","Spine.Unity.FollowLocationRigidbody","Spine.Unity.FollowLocationRigidbody2D","Spine.Unity.SkeletonUtility","Spine.Unity.SkeletonUtilityConstraint","Spine.Unity.SkeletonUtilityBone","Coffee.UIExtensions.UIParticle","TMPro.TextContainer","TMPro.TextMeshPro","TMPro.TMP_Dropdown","TMPro.TMP_SelectionCaret","TMPro.TMP_SubMesh","TMPro.TMP_SubMeshUI","TMPro.TMP_Text","Spine.Unity.Examples.BasicPlatformerController","UnityEngine.CharacterController","Spine.Unity.Examples.SkeletonGhost","Spine.Unity.Examples.RenderExistingMesh","Spine.Unity.Examples.SkeletonGraphicRenderTexture","Spine.Unity.Examples.SkeletonRenderTexture","Spine.Unity.Examples.SkeletonRenderTextureFadeout","Spine.Unity.Examples.SkeletonRenderTextureBase","Spine.Unity.Examples.SkeletonRagdoll","Spine.Unity.Examples.SkeletonRagdoll2D","Spine.Unity.Examples.SkeletonUtilityEyeConstraint","Spine.Unity.Examples.SkeletonUtilityGroundConstraint","Spine.Unity.Examples.SpineGauge","Unity.VisualScripting.SceneVariables","UnityEngine.U2D.Animation.SpriteSkin","UnityEngine.UI.Dropdown","UnityEngine.UI.Graphic","UnityEngine.UI.AspectRatioFitter","UnityEngine.UI.ContentSizeFitter","UnityEngine.UI.GridLayoutGroup","UnityEngine.UI.HorizontalOrVerticalLayoutGroup","UnityEngine.UI.LayoutElement","UnityEngine.UI.LayoutGroup","UnityEngine.UI.VerticalLayoutGroup","UnityEngine.UI.Mask","UnityEngine.UI.MaskableGraphic","UnityEngine.UI.RectMask2D","UnityEngine.UI.Scrollbar","UnityEngine.UI.ScrollRect","UnityEngine.UI.Toggle","UnityEngine.EventSystems.BaseInputModule","UnityEngine.EventSystems.PointerInputModule","UnityEngine.EventSystems.TouchInputModule","UnityEngine.EventSystems.Physics2DRaycaster","UnityEngine.EventSystems.PhysicsRaycaster","Unity.VisualScripting.StateMachine"]

Deserializers.unityVersion = "2022.3.62f1";

Deserializers.productName = "Skewer Shuffle";

Deserializers.lunaInitializationTime = "08/15/2025 03:14:52";

Deserializers.lunaDaysRunning = "13.0";

Deserializers.lunaVersion = "6.3.0";

Deserializers.lunaSHA = "7c1090235e749b60367a931fd9d8e53ca14842b9";

Deserializers.creativeName = "250828_LamDX_BBQGrill_8d25";

Deserializers.lunaAppID = "31635";

Deserializers.projectId = "9fd9c6f453db0854f930de01c72b834f";

Deserializers.packagesInfo = "com.unity.shadergraph: 16.0.5\ncom.unity.textmeshpro: 3.0.9\ncom.unity.timeline: 1.8.6\ncom.unity.ugui: 2.0.0";

Deserializers.externalJsLibraries = "";

Deserializers.androidLink = ( typeof window !== "undefined")&&window.$environment.packageConfig.androidLink?window.$environment.packageConfig.androidLink:'Empty';

Deserializers.iosLink = ( typeof window !== "undefined")&&window.$environment.packageConfig.iosLink?window.$environment.packageConfig.iosLink:'Empty';

Deserializers.base64Enabled = "False";

Deserializers.minifyEnabled = "True";

Deserializers.isForceUncompressed = "False";

Deserializers.isAntiAliasingEnabled = "False";

Deserializers.isRuntimeAnalysisEnabledForCode = "True";

Deserializers.runtimeAnalysisExcludedClassesCount = "1928";

Deserializers.runtimeAnalysisExcludedMethodsCount = "5885";

Deserializers.runtimeAnalysisExcludedModules = "";

Deserializers.isRuntimeAnalysisEnabledForShaders = "True";

Deserializers.isRealtimeShadowsEnabled = "False";

Deserializers.isReferenceAmbientProbeBaked = "False";

Deserializers.isLunaCompilerV2Used = "False";

Deserializers.companyName = "BBOLD GAMES";

Deserializers.buildPlatform = "StandaloneWindows64";

Deserializers.applicationIdentifier = "com.DefaultCompany.com.unity.template.mobile2D";

Deserializers.disableAntiAliasing = true;

Deserializers.graphicsConstraint = 28;

Deserializers.linearColorSpace = false;

Deserializers.buildID = "ecd591e3-fe95-4da0-ab27-dcb557891f1c";

Deserializers.runtimeInitializeOnLoadInfos = [[["UnityEngine","Rendering","DebugUpdater","RuntimeInit"],["UnityEngine","Experimental","Rendering","ScriptableRuntimeReflectionSystemSettings","ScriptingDirtyReflectionSystemInstance"]],[["Unity","VisualScripting","RuntimeVSUsageUtility","RuntimeInitializeOnLoadBeforeSceneLoad"],["UnityEngine","AdaptivePerformance","AdaptivePerformanceInitializer","Initialize"],["Coffee","UIParticleInternal","UIExtraCallbacks","InitializeOnLoad"]],[["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["UnityEngine","AdaptivePerformance","AdaptivePerformanceGeneralSettings","AttemptInitializeAdaptivePerformanceOnLoad"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"]],[["UnityEngine","AdaptivePerformance","AdaptivePerformanceGeneralSettings","AttemptStartAdaptivePerformanceOnBeforeSplashScreen"],["UnityEngine","Experimental","Rendering","XRSystem","XRSystemInit"]],[["Coffee","UIParticleInternal","MaterialRepository","Clear"],["Coffee","UIParticleInternal","FrameCache","Clear"],["Spine","Unity","AttachmentTools","AtlasUtilities","Init"],["UnityEditor","AdaptivePerformance","Simulator","Editor","SimulatorAdaptivePerformanceSubsystem","RegisterDescriptor"]]];

Deserializers.typeNameToIdMap = function(){ var i = 0; return Deserializers.types.reduce( function( res, item ) { res[ item ] = i++; return res; }, {} ) }()

