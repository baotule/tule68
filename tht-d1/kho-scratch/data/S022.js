makeLesson("S022", {
  "scripts": [
    [
      2,
      [
        "flag"
      ],
      [
        "set",
        "Chờ",
        0
      ],
      [
        "set",
        "Mốc xe",
        0
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "if",
        [
          "=",
          [
            "var",
            "Chờ"
          ],
          0
        ],
        [
          [
            "set",
            "Chờ",
            1
          ],
          [
            "together",
            "Bắt đầu"
          ]
        ]
      ]
    ],
    [
      2,
      [
        "receive",
        "Bắt đầu"
      ],
      [
        "together",
        "Qua phố"
      ],
      [
        "wait",
        0.1
      ],
      [
        "waitFor",
        [
          "=",
          [
            "ofX",
            "x position",
            "Xe nhỏ"
          ],
          170
        ]
      ],
      [
        "set",
        "Mốc xe",
        [
          "ofX",
          "x position",
          "Xe nhỏ"
        ]
      ],
      [
        "send",
        "Bước"
      ],
      [
        "set",
        "Chờ",
        0
      ]
    ],
    [
      1,
      [
        "receive",
        "Qua phố"
      ],
      [
        "go",
        -180,
        -90
      ],
      [
        "glide",
        1.5,
        170,
        -90
      ]
    ],
    [
      0,
      [
        "receive",
        "Qua phố"
      ],
      [
        "go",
        0,
        -145
      ]
    ],
    [
      0,
      [
        "receive",
        "Bước"
      ],
      [
        "glide",
        0.6,
        0,
        -30
      ],
      [
        "say",
        "An toàn"
      ]
    ]
  ],
  "vars": [
    "Chờ",
    "Mốc xe"
  ],
  "lists": {},
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        2,
        4,
        1
      ],
      "kind": "condition",
      "wrong": [
        ">",
        [
          "ofX",
          "x position",
          "Xe nhỏ"
        ],
        -190
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Chờ": 0,
    "y": -30,
    "other": 170,
    "Mốc xe": 170,
    "say": "An toàn"
  },
  "hint": "Chờ lâu hơn:Cho xe chạy 2.5 giây, thử lại lúc giữa đường.",
  "positions": [
    [
      0,
      -145
    ],
    [
      -180,
      -90
    ],
    [
      0,
      35
    ]
  ],
  "upright": true,
  "sizes": [
    22,
    23,
    48
  ],
  "layers": [
    3,
    4,
    1
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm vạch sang đường. Xe đi từ trái sang phải; bạn đứng nguyên ở lề cho đến khi xe tới x=170, rồi mới sang. Bấm lại thử lượt khác. Khi xe chưa đến đích bạn không bước; Mốc xe lưu x của xe lúc bắt đầu sang.",
    "call": "Bạn qua phố an toàn",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "delay": 2.8
          }
        ],
        "expect": {
          "Chờ": 0,
          "y": -30,
          "other": 170,
          "Mốc xe": 170,
          "say": "An toàn"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "delay": 0.25
          }
        ],
        "expect": {
          "Chờ": 1,
          "y": -145
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "delay": 0.2
          },
          {
            "actor": 2
          },
          {
            "delay": 2.8
          }
        ],
        "expect": {
          "Chờ": 0,
          "y": -30,
          "other": 170,
          "Mốc xe": 170
        }
      }
    ]
  }
});
