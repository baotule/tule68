makeLesson("S086", {
  "scripts": [
    [
      3,
      [
        "flag"
      ],
      [
        "set",
        "Trang",
        1
      ],
      [
        "set",
        "Đường",
        ""
      ],
      [
        "set",
        "Kết",
        ""
      ],
      [
        "set",
        "Báo",
        "Ngã 1"
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "wear",
        "Một"
      ]
    ],
    [
      0,
      [
        "click"
      ],
      [
        "either",
        [
          "=",
          [
            "var",
            "Trang"
          ],
          1
        ],
        [
          [
            "set",
            "Đường",
            "Rừng"
          ],
          [
            "send",
            "Ngã 2"
          ]
        ],
        [
          [
            "if",
            [
              "=",
              [
                "var",
                "Trang"
              ],
              2
            ],
            [
              [
                "either",
                [
                  "=",
                  [
                    "var",
                    "Đường"
                  ],
                  "Rừng"
                ],
                [
                  [
                    "set",
                    "Kết",
                    "Lá"
                  ],
                  [
                    "send",
                    "Hết"
                  ]
                ],
                [
                  [
                    "set",
                    "Báo",
                    "Không thấy lá"
                  ]
                ]
              ]
            ]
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
        "either",
        [
          "=",
          [
            "var",
            "Trang"
          ],
          1
        ],
        [
          [
            "set",
            "Đường",
            "Sông"
          ],
          [
            "send",
            "Ngã 2"
          ]
        ],
        [
          [
            "if",
            [
              "=",
              [
                "var",
                "Trang"
              ],
              2
            ],
            [
              [
                "either",
                [
                  "=",
                  [
                    "var",
                    "Đường"
                  ],
                  "Sông"
                ],
                [
                  [
                    "set",
                    "Kết",
                    "Thuyền"
                  ],
                  [
                    "send",
                    "Hết"
                  ]
                ],
                [
                  [
                    "set",
                    "Báo",
                    "Không có thuyền"
                  ]
                ]
              ]
            ]
          ]
        ]
      ]
    ],
    [
      3,
      [
        "receive",
        "Ngã 2"
      ],
      [
        "set",
        "Trang",
        2
      ],
      [
        "push",
        [
          "var",
          "Đường"
        ],
        "Dãy"
      ],
      [
        "set",
        "Báo",
        "Ngã 2"
      ],
      [
        "wear",
        "Hai"
      ]
    ],
    [
      3,
      [
        "click"
      ],
      [
        "if",
        [
          "=",
          [
            "var",
            "Trang"
          ],
          2
        ],
        [
          [
            "set",
            "Kết",
            "Về"
          ],
          [
            "send",
            "Hết"
          ]
        ]
      ]
    ],
    [
      3,
      [
        "receive",
        "Hết"
      ],
      [
        "set",
        "Trang",
        3
      ],
      [
        "push",
        [
          "var",
          "Kết"
        ],
        "Dãy"
      ],
      [
        "set",
        "Báo",
        "Trang cuối"
      ],
      [
        "send",
        "Đọc"
      ]
    ],
    [
      2,
      [
        "receive",
        "Đọc"
      ],
      [
        "say",
        [
          "join",
          [
            "join",
            [
              "var",
              "Đường"
            ],
            " → "
          ],
          [
            "var",
            "Kết"
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Trang",
    "Đường",
    "Kết",
    "Báo"
  ],
  "lists": {
    "Dãy": []
  },
  "hiddenVars": [
    "Kết"
  ],
  "bugs": [
    {
      "path": [
        2,
        2,
        3,
        0,
        2,
        0,
        1
      ],
      "kind": "condition",
      "wrong": [
        "=",
        [
          "var",
          "Đường"
        ],
        "Rừng"
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Trang": 2,
    "Đường": "Rừng",
    "Báo": "Không có thuyền",
    "list": "Rừng"
  },
  "hint": "Thêm ngã:Cho lựa chọn Về dẫn đến lời kết riêng.",
  "positions": [
    [
      -140,
      30
    ],
    [
      30,
      30
    ],
    [
      150,
      -120
    ],
    [
      0,
      -90
    ]
  ],
  "upright": true,
  "sizes": [
    30,
    32,
    25,
    72
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Ngã 1: bấm Cú chọn Rừng, bấm Bạn nhỏ chọn Sông. Ngã 2: nếu Rừng chỉ được chọn Lá (Cú), nếu Sông chỉ được chọn Thuyền (Bạn nhỏ); hoặc bấm Sách chọn Về. Chọn sai sẽ không lật trang. Rô-bốt đọc tóm tắt cả hai quyết định.",
    "call": "Trang cuối nhắc cả hai quyết định",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "Trang": 2,
          "Đường": "Rừng",
          "Báo": "Không có thuyền",
          "list": "Rừng"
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
            "actor": 1
          }
        ],
        "expect": {
          "Trang": 3,
          "Đường": "Sông",
          "list": "Sông,Thuyền",
          "say": "Sông → Thuyền"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "Trang": 3,
          "list": "Rừng,Lá",
          "say": "Rừng → Lá"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          },
          {
            "actor": 3
          }
        ],
        "expect": {
          "Trang": 3,
          "list": "Sông,Về",
          "say": "Sông → Về"
        }
      }
    ]
  },
  "visibleLists": {
    "Dãy": [
      330,
      10,
      145,
      102
    ]
  },
  "printCompact": true
});
