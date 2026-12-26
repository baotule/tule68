makeLesson("S271", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "i",
        1
      ],
      [
        "set",
        "Tên",
        "An"
      ],
      [
        "set",
        "Mới",
        0
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "go",
        -150,
        -50
      ]
    ],
    [
      1,
      [
        "click"
      ],
      [
        "set",
        "i",
        [
          "+",
          1,
          [
            "mod",
            [
              "var",
              "i"
            ],
            3
          ]
        ]
      ],
      [
        "set",
        "Tên",
        [
          "item",
          [
            "var",
            "i"
          ],
          "TênL"
        ]
      ]
    ],
    [
      0,
      [
        "click"
      ],
      [
        "set",
        "Đến",
        [
          "var",
          "Tên"
        ]
      ],
      [
        "go",
        -150,
        -50
      ],
      [
        "glide",
        0.6,
        100,
        -50
      ],
      [
        "either",
        [
          "contains",
          [
            "var",
            "Đến"
          ],
          "Dãy"
        ],
        [
          [
            "say",
            "Gặp lại"
          ]
        ],
        [
          [
            "push",
            [
              "var",
              "Đến"
            ],
            "Dãy"
          ],
          [
            "add",
            "Mới",
            1
          ],
          [
            "say",
            "Xin chào"
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "i",
    "Tên",
    "Mới",
    "Đến"
  ],
  "lists": {
    "Dãy": [],
    "TênL": [
      "An",
      "Bình",
      "Chi"
    ]
  },
  "hiddenVars": [
    "i",
    "Đến"
  ],
  "bugs": [
    {
      "path": [
        2,
        5,
        1
      ],
      "kind": "condition",
      "wrong": [
        "not",
        [
          "contains",
          [
            "var",
            "Đến"
          ],
          "Dãy"
        ]
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Tên": "An",
    "Mới": 1,
    "list": "An",
    "say": "Gặp lại",
    "x": 100
  },
  "hint": "Ngày mới:Thêm tên thứ tư và thử chào lại.",
  "positions": [
    [
      -150,
      -50
    ],
    [
      -55,
      -115
    ],
    [
      140,
      -45
    ]
  ],
  "upright": true,
  "sizes": [
    26,
    26,
    85
  ],
  "layers": [
    4,
    3,
    1
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Bạn đồng hành để đổi tên An, Bình, Chi. Bấm Bạn nhỏ cho bạn bước vào cổng. Chỉ lần đầu thấy tên thì thêm vào Dãy, tăng Mới, chào Xin chào. Gặp lại báo Gặp lại. Cờ xanh bắt đầu ngày mới.",
    "call": "Hiện số bạn mới đã đón",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "delay": 1
          },
          {
            "actor": 0
          },
          {
            "delay": 1
          }
        ],
        "expect": {
          "Tên": "An",
          "Mới": 1,
          "list": "An",
          "say": "Gặp lại",
          "x": 100
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          },
          {
            "actor": 0
          },
          {
            "delay": 1
          }
        ],
        "expect": {
          "Tên": "Bình",
          "Mới": 1,
          "list": "Bình",
          "say": "Xin chào"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "delay": 1
          },
          {
            "actor": 1
          },
          {
            "actor": 0
          },
          {
            "delay": 1
          },
          {
            "actor": 1
          },
          {
            "actor": 0
          },
          {
            "delay": 1
          }
        ],
        "expect": {
          "Tên": "Chi",
          "Mới": 3,
          "list": "An,Bình,Chi"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "delay": 0.1
          },
          {
            "actor": 1
          },
          {
            "delay": 1
          }
        ],
        "expect": {
          "Tên": "Bình",
          "Đến": "An",
          "Mới": 1,
          "list": "An"
        }
      }
    ]
  },
  "visibleLists": {
    "Dãy": [
      325,
      5,
      145,
      114
    ]
  },
  "printCompact": true
});
