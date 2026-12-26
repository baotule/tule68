makeLesson("S414", {
  "scripts": [
    [
      2,
      [
        "flag"
      ],
      [
        "dir",
        90
      ]
    ],
    [
      3,
      [
        "flag"
      ],
      [
        "size",
        100
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "dir",
        [
          "-",
          150,
          [
            "heading"
          ]
        ]
      ],
      [
        "send",
        "Nghiêng"
      ]
    ],
    [
      3,
      [
        "receive",
        "Nghiêng"
      ],
      [
        "size",
        [
          "/",
          100,
          [
            "math",
            "cos",
            [
              "-",
              90,
              [
                "ofDir",
                "direction",
                "Bình"
              ]
            ]
          ]
        ]
      ]
    ]
  ],
  "vars": [],
  "lists": {},
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        3,
        2
      ],
      "kind": "variable",
      "wrong": [
        "size",
        100
      ]
    }
  ],
  "count": 1,
  "tests": {
    "thirdDir": 60,
    "fourthDir": 90,
    "fourthSize": 115.47005
  },
  "hint": "Góc khác:Thử nghiêng 20° và quan sát đường cắt.",
  "positions": [
    [
      -155,
      -105
    ],
    [
      155,
      -105
    ],
    [
      0,
      20
    ],
    [
      0,
      20
    ]
  ],
  "upright": false,
  "sizes": [
    27,
    27,
    100,
    100
  ],
  "layers": [
    3,
    4,
    1,
    2
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Bình để nghiêng trái 30° hoặc dựng thẳng. Đường mặt nước luôn hướng ngang, nằm giữa bình; khi bình nghiêng, chiều rộng đường cắt hai thành tăng theo 1/cos góc nghiêng. Cờ xanh làm bình đứng thẳng.",
    "call": "Đường nước cắt hai thành ở độ cao mới",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          }
        ],
        "expect": {
          "thirdDir": 60,
          "fourthDir": 90,
          "fourthSize": 115.47005
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 2
          }
        ],
        "expect": {
          "thirdDir": 90,
          "fourthDir": 90,
          "fourthSize": 100
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "delay": 0.4
          }
        ],
        "expect": {
          "thirdDir": 90,
          "fourthDir": 90,
          "fourthSize": 100
        }
      }
    ]
  },
  "rotationStyle": "all around"
});
