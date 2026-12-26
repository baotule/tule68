makeLesson("S122", {
  "scripts": [
    [
      2,
      [
        "flag"
      ],
      [
        "set",
        "Mái",
        0
      ],
      [
        "set",
        "Ao",
        0
      ],
      [
        "set",
        "Đích",
        0
      ],
      [
        "go",
        0,
        95
      ]
    ],
    [
      0,
      [
        "click"
      ],
      [
        "if",
        [
          "=",
          [
            "var",
            "Đích"
          ],
          0
        ],
        [
          [
            "set",
            "Đích",
            -135
          ],
          [
            "add",
            "Mái",
            1
          ],
          [
            "send",
            "Rơi"
          ],
          [
            "effect",
            "brightness",
            35
          ]
        ]
      ]
    ],
    [
      1,
      [
        "click"
      ],
      [
        "if",
        [
          "=",
          [
            "var",
            "Đích"
          ],
          0
        ],
        [
          [
            "set",
            "Đích",
            135
          ],
          [
            "add",
            "Ao",
            1
          ],
          [
            "send",
            "Rơi"
          ],
          [
            "effect",
            "brightness",
            35
          ]
        ]
      ]
    ],
    [
      2,
      [
        "receive",
        "Rơi"
      ],
      [
        "go",
        0,
        95
      ],
      [
        "glide",
        0.4,
        [
          "var",
          "Đích"
        ],
        0
      ],
      [
        "set",
        "Đích",
        0
      ]
    ],
    [
      0,
      [
        "flag"
      ],
      [
        "effect",
        "brightness",
        0
      ]
    ],
    [
      1,
      [
        "flag"
      ],
      [
        "effect",
        "brightness",
        0
      ]
    ]
  ],
  "vars": [
    "Mái",
    "Ao",
    "Đích"
  ],
  "lists": {},
  "hiddenVars": [
    "Đích"
  ],
  "bugs": [
    {
      "path": [
        2,
        2,
        2,
        1
      ],
      "kind": "variable",
      "wrong": [
        "add",
        "Mái",
        1
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Mái": 1,
    "Ao": 1,
    "thirdX": 135,
    "thirdY": 0,
    "brightness": 35,
    "otherBrightness": 35
  },
  "hint": "Mưa ba nơi:Thêm một vùng nhận và bộ đếm riêng.",
  "positions": [
    [
      -135,
      -45
    ],
    [
      135,
      -45
    ],
    [
      0,
      95
    ]
  ],
  "upright": true,
  "sizes": [
    31,
    28,
    70
  ],
  "layers": [
    3,
    3,
    2
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Chuông (mái hiên) hoặc Nốt nhạc (ao) để giọt rơi tới nguồn đã chọn. Mỗi nơi có bộ đếm riêng và sáng khi nhận giọt. Không dùng âm thanh. Cờ xanh xóa cả hai đếm.",
    "call": "Đếm riêng hai nguồn tín hiệu",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "delay": 0.8
          },
          {
            "actor": 1
          },
          {
            "delay": 0.8
          }
        ],
        "expect": {
          "Mái": 1,
          "Ao": 1,
          "thirdX": 135,
          "thirdY": 0,
          "brightness": 35,
          "otherBrightness": 35
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "delay": 0.8
          },
          {
            "actor": 0
          },
          {
            "delay": 0.8
          }
        ],
        "expect": {
          "Mái": 2,
          "Ao": 0,
          "thirdX": -135,
          "otherBrightness": 0
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          },
          {
            "delay": 0.8
          }
        ],
        "expect": {
          "Mái": 0,
          "Ao": 1,
          "thirdX": 135,
          "brightness": 0
        }
      }
    ]
  }
});
