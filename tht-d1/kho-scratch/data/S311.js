makeLesson("S311", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "go",
        -40,
        -30
      ],
      [
        "say",
        "Chọn lá"
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "either",
        [
          "<",
          100,
          160
        ],
        [
          [
            "send",
            "Nhảy"
          ]
        ],
        [
          [
            "send",
            "Chỉ"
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
        "send",
        "Chỉ"
      ]
    ],
    [
      0,
      [
        "receive",
        "Nhảy"
      ],
      [
        "go",
        -40,
        70
      ],
      [
        "say",
        "Tới gần"
      ]
    ],
    [
      0,
      [
        "receive",
        "Chỉ"
      ],
      [
        "say",
        "Chỉ lá gần"
      ]
    ]
  ],
  "vars": [
    "Gần",
    "Xa"
  ],
  "lists": {},
  "hiddenVars": [
    "Gần",
    "Xa"
  ],
  "bugs": [
    {
      "path": [
        1,
        2,
        1
      ],
      "kind": "condition",
      "wrong": [
        ">",
        100,
        160
      ]
    }
  ],
  "count": 1,
  "tests": {
    "x": -40,
    "y": 70,
    "startX": -40,
    "Gần": 0,
    "Xa": 0,
    "dir": 90,
    "say": "Tới gần"
  },
  "hint": "Đảo dấu:Đổi nhỏ hơn thành lớn hơn.",
  "positions": [
    [
      -40,
      -30
    ],
    [
      120,
      -30
    ],
    [
      -40,
      70
    ]
  ],
  "upright": true,
  "sizes": [
    36,
    36,
    80
  ],
  "layers": [
    3,
    2,
    1
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Lá sen nếu lá gần hơn cá: ếch so 100 với 160 rồi nhảy tới lá. Bấm Cá thì ếch đứng yên và nói chỉ lá gần.",
    "call": "Ếch chỉ lá gần hơn nếu chọn sai",
    "alt": 4,
    "gestures": [
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 2
          }
        ],
        "expect": {
          "x": -40,
          "y": 70,
          "startX": -40,
          "Gần": 0,
          "Xa": 0,
          "dir": 90,
          "say": "Tới gần"
        }
      },
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 1
          }
        ],
        "expect": {
          "x": -40,
          "y": -30,
          "startX": -40,
          "Gần": 0,
          "Xa": 0,
          "dir": 90,
          "say": "Chỉ lá gần"
        }
      }
    ]
  }
});
